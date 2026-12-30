import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BackHandler, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { IconButton } from '@/components/IconButton';
import { MovementList } from '@/components/MovementList';
import { Sheet } from '@/components/Sheet';
import { WorkoutClock } from '@/components/WorkoutClock';
import { WorkoutControls } from '@/components/WorkoutControls';
import { fonts, SCREEN_PADDING, type Colors } from '@/constants/theme';
import { findHero, getFormatLabel, type Hero } from '@/data/heroes';
import { scaleHero, type Level } from '@/data/scaling';
import { formatTimerConfig } from '@/domain/format';
import { TIMER_MODES, type TimerConfig, type TimerState } from '@/domain/timer';
import { createThemedStyles, useColors } from '@/hooks/useColors';
import { useKeepScreenAwake } from '@/hooks/useKeepScreenAwake';
import { useMovementChecklist } from '@/hooks/useMovementChecklist';
import { useStrings } from '@/hooks/useStrings';
import { useWorkoutTimer, type TimerStatus } from '@/hooks/useWorkoutTimer';
import { showDialog } from '@/state/dialog';
import { useAppState } from '@/state/store';

function parseTimerConfig(serializedConfig: string | undefined): TimerConfig | null {
  if (!serializedConfig) return null;
  try {
    const config = JSON.parse(serializedConfig) as TimerConfig;
    return TIMER_MODES.includes(config.mode) ? config : null;
  } catch {
    return null;
  }
}

export default function WorkoutScreen() {
  const labels = useStrings().workout;
  const params = useLocalSearchParams<{ heroId?: string; config?: string; level?: Level }>();
  const { heroId, level = 'rx' } = params;
  const hero = useMemo(() => {
    const rxHero = findHero(heroId);
    return rxHero && scaleHero(rxHero, level);
  }, [heroId, level]);
  const config = useMemo(
    () => hero?.timerConfig ?? parseTimerConfig(params.config),
    [hero, params.config],
  );
  if (!config) {
    return (
      <EmptyState title={labels.notFoundTitle}>
        <Button label={labels.chooseTimer} onPress={() => router.navigate('/')} />
      </EmptyState>
    );
  }
  return <WorkoutTimer config={config} hero={hero} level={level} />;
}

type WorkoutTimerProps = { config: TimerConfig; hero?: Hero; level: Level };

function WorkoutTimer({ config, hero, level }: WorkoutTimerProps) {
  const colors = useColors();
  const styles = useStyles();
  const strings = useStrings();
  const labels = strings.workout;
  useKeepScreenAwake();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const countdownSeconds = useAppState((state) => state.settings.countdownSeconds);
  const timer = useWorkoutTimer(config, countdownSeconds);
  const { status, timerState, roundMarks } = timer;

  const [notes, setNotes] = useState('');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const checklist = useMovementChecklist(hero);
  const hasNotes = notes.trim() !== '';

  const reset = () => {
    timer.reset();
    checklist.clear();
  };

  const markRound = () => {
    timer.markRound();
    checklist.startNextRound();
  };

  const isInProgress = status === 'running' || status === 'paused';
  const isCountdown = isInProgress && timerState.phase === 'countdown';
  const hasTimedRounds = config.mode === 'emom' || config.mode === 'interval';

  const close = useCallback(() => {
    if (!isInProgress && !hasNotes) {
      router.back();
      return;
    }
    showDialog({
      title: labels.leaveTitle,
      message: hasNotes ? labels.leaveMessage : labels.progressLost,
      confirmation: { label: labels.leaveConfirm, onConfirm: () => router.back() },
    });
  }, [isInProgress, hasNotes, labels]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => subscription.remove();
  }, [close]);

  const confirmReset = () =>
    showDialog({
      title: labels.resetTitle,
      message: labels.progressLost,
      confirmation: { label: labels.reset, onConfirm: reset },
    });

  const saveHeroResult = (heroId: string) =>
    router.replace({
      pathname: '/result',
      params: {
        heroId,
        level,
        ...(hasNotes && { notes }),
        ...(hero?.scoreType === 'time' && { time: String(Math.floor(timerState.workMs / 1000)) }),
        ...(hero?.scoreType === 'rounds' &&
          roundMarks.length > 0 && { rounds: String(roundMarks.length) }),
      },
    });

  const isLandscape = width > height;
  const showMovements = hero !== undefined && !isCountdown;
  const clockColumnWidth = isLandscape && showMovements ? width * 0.55 : width;
  const { background, foreground } = getPhaseColors(status, timerState, colors);

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: background,
          paddingTop: insets.top + 4,
          paddingBottom: insets.bottom + 16,
          paddingLeft: insets.left + SCREEN_PADDING,
          paddingRight: insets.right + SCREEN_PADDING,
        },
      ]}
    >
      {background === colors.background ? null : (
        <StatusBar style={foreground === colors.white ? 'light' : 'dark'} />
      )}
      <View style={styles.header}>
        <IconButton
          icon="close"
          accessibilityLabel={labels.closeTimer}
          color={foreground}
          onPress={close}
        />
        <Text numberOfLines={1} style={[styles.title, { color: foreground }]}>
          {hero?.name ?? formatTimerConfig(config, strings)}
        </Text>
        {hero ? (
          <IconButton
            icon={hasNotes ? 'document-text' : 'document-text-outline'}
            accessibilityLabel={labels.editNotes}
            color={foreground}
            onPress={() => setIsEditingNotes(true)}
          />
        ) : (
          <View style={styles.headerSpacer} />
        )}
      </View>

      <View style={[styles.body, isLandscape && styles.landscapeBody]}>
        <WorkoutClock
          config={config}
          status={status}
          timerState={timerState}
          roundMarks={roundMarks}
          targetRounds={hero?.targetRounds ?? null}
          maxWidth={clockColumnWidth - insets.left - insets.right - SCREEN_PADDING * 2}
          maxFontSize={height * (isLandscape ? 0.42 : 0.3)}
          color={foreground}
          style={(isLandscape || !showMovements) && styles.expandedClock}
        />
        {hero && showMovements ? (
          <ScrollView style={styles.movements} contentContainerStyle={styles.movementsContent}>
            <Text
              style={[styles.format, background !== colors.background && { color: foreground }]}
            >
              {getFormatLabel(hero, strings)}
            </Text>
            <MovementList
              hero={hero}
              color={foreground}
              doneIndexes={checklist.doneIndexes}
              onToggle={checklist.toggle}
            />
          </ScrollView>
        ) : null}
      </View>

      <View style={styles.progressTrack}>
        <View
          style={{
            height: '100%',
            width: `${isInProgress ? (timerState.progress ?? 0) * 100 : 0}%`,
            backgroundColor: foreground,
          }}
        />
      </View>

      <WorkoutControls
        status={status}
        isLandscape={isLandscape}
        canMarkRound={isInProgress && !isCountdown && !hasTimedRounds}
        canFinish={!isCountdown && (config.mode === 'forTime' || hero !== undefined)}
        canSave={hero !== undefined}
        onStart={timer.start}
        onPause={timer.pause}
        onResume={timer.resume}
        onFinish={timer.finish}
        onReset={confirmReset}
        onRestart={reset}
        onMarkRound={markRound}
        onSave={() => hero && saveHeroResult(hero.id)}
        onClose={close}
      />

      {isEditingNotes ? (
        <Sheet title={labels.notes} onClose={() => setIsEditingNotes(false)}>
          <TextInput
            autoFocus
            multiline
            accessibilityLabel={labels.notes}
            onChangeText={setNotes}
            style={styles.notesInput}
            value={notes}
          />
        </Sheet>
      ) : null}
    </View>
  );
}

/** The whole screen changes color, so the phase can be read from across the gym. */
function getPhaseColors(status: TimerStatus, { phase }: TimerState, colors: Colors) {
  if (status === 'finished') return { background: colors.finished, foreground: colors.white };
  if (status !== 'idle' && phase === 'countdown') {
    return { background: colors.prepare, foreground: colors.onPrepare };
  }
  if (status !== 'idle' && phase === 'rest')
    return { background: colors.rest, foreground: colors.white };
  return { background: colors.background, foreground: colors.text };
}

const useStyles = createThemedStyles((colors) => ({
  screen: { flex: 1 },
  // Lines the close icon up with the content edge, past the padding of its touch area.
  header: { flexDirection: 'row', alignItems: 'center', marginHorizontal: -10 },
  headerSpacer: { width: 44 },
  title: { flex: 1, textAlign: 'center', fontFamily: fonts.semiBold, fontSize: 24 },
  body: { flex: 1 },
  landscapeBody: { flexDirection: 'row' },
  expandedClock: { flex: 1 },
  movements: { flex: 1 },
  movementsContent: { gap: 6, paddingVertical: 8 },
  format: { color: colors.textMuted, fontFamily: fonts.semiBold, fontSize: 21 },
  // Short enough to stay above the keyboard.
  notesInput: {
    height: 200,
    padding: 14,
    borderRadius: 12,
    color: colors.text,
    fontSize: 17,
    textAlignVertical: 'top',
    backgroundColor: colors.surface,
  },
  progressTrack: { height: 6, borderRadius: 3, overflow: 'hidden', marginVertical: 14 },
}));
