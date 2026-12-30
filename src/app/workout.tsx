import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BackHandler, ScrollView, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { ClockDigits } from '@/components/ClockDigits';
import { EmptyState } from '@/components/EmptyState';
import { IconButton } from '@/components/IconButton';
import { MovementList } from '@/components/MovementList';
import { Sheet } from '@/components/Sheet';
import { WorkoutControls } from '@/components/WorkoutControls';
import { fonts, SCREEN_PADDING, type Colors } from '@/constants/theme';
import { findHero, getFormatLabel, type Hero } from '@/data/heroes';
import { scaleHero, type Level } from '@/data/scaling';
import { formatDuration, formatTimerConfig } from '@/domain/format';
import { TIMER_MODES, type TimerConfig, type TimerState } from '@/domain/timer';
import { createThemedStyles, useColors } from '@/hooks/useColors';
import { useKeepScreenAwake } from '@/hooks/useKeepScreenAwake';
import { useWorkoutTimer, type TimerStatus } from '@/hooks/useWorkoutTimer';
import { strings } from '@/i18n/ptBR';
import { showDialog } from '@/state/dialog';
import { useAppState } from '@/state/store';

const labels = strings.workout;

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
  useKeepScreenAwake();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const countdownSeconds = useAppState((state) => state.settings.countdownSeconds);
  const timer = useWorkoutTimer(config, countdownSeconds);
  const { status, timerState, roundMarks } = timer;

  const [notes, setNotes] = useState('');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [doneIndexes, setDoneIndexes] = useState<number[]>([]);
  const hasNotes = notes.trim() !== '';

  const toggleMovement = (index: number) =>
    setDoneIndexes((done) =>
      done.includes(index) ? done.filter((item) => item !== index) : [...done, index],
    );

  const reset = () => {
    timer.reset();
    setDoneIndexes([]);
  };

  // Each round starts with a clean checklist, except for movements done only once, outside a block.
  // shortcut: clears every block, track the current one if workouts with several blocks need it.
  const markRound = () => {
    timer.markRound();
    const repeatsEverything = hero?.scoreType === 'rounds' || hero?.targetRounds != null;
    setDoneIndexes((done) =>
      repeatsEverything ? [] : done.filter((index) => !hero?.movements[index].isNested),
    );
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
  }, [isInProgress, hasNotes]);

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
      <StatusBar
        style={foreground === colors.white || foreground === '#F4F1EA' ? 'light' : 'dark'}
      />
      <View style={styles.header}>
        <IconButton
          icon="close"
          accessibilityLabel={labels.closeTimer}
          color={foreground}
          onPress={close}
        />
        <Text numberOfLines={1} style={[styles.title, { color: foreground }]}>
          {hero?.name ?? formatTimerConfig(config)}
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
        <View style={[styles.clock, (isLandscape || !showMovements) && styles.expandedClock]}>
          <Text accessibilityLiveRegion="polite" style={[styles.phase, { color: foreground }]}>
            {getPhaseLabel(status, timerState, config)}
          </Text>
          <ClockDigits
            value={getClockValue(status, timerState, config)}
            maxWidth={clockColumnWidth - insets.left - insets.right - SCREEN_PADDING * 2}
            maxFontSize={height * (isLandscape ? 0.42 : 0.3)}
            color={foreground}
          />
          <Text style={[styles.rounds, { color: foreground }]}>
            {hasTimedRounds && isInProgress && !isCountdown
              ? labels.roundOf(timerState.round, config.rounds)
              : getRoundMarksLabel(roundMarks, hero?.targetRounds ?? null)}
          </Text>
        </View>
        {hero && showMovements ? (
          <ScrollView style={styles.movements} contentContainerStyle={styles.movementsContent}>
            <Text
              style={[styles.format, background !== colors.background && { color: foreground }]}
            >
              {getFormatLabel(hero)}
            </Text>
            <MovementList
              hero={hero}
              color={foreground}
              doneIndexes={doneIndexes}
              onToggle={toggleMovement}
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

function getPhaseLabel(status: TimerStatus, { phase }: TimerState, config: TimerConfig): string {
  // A blank line keeps the clock still when the label appears.
  if (status === 'idle') return ' ';
  if (status === 'paused') return labels.paused;
  if (status === 'finished') return labels.finalTime;
  if (phase === 'countdown') return labels.prepare;
  if (config.mode !== 'interval') return ' ';
  return phase === 'rest' ? labels.rest : labels.work;
}

function getClockValue(status: TimerStatus, timerState: TimerState, config: TimerConfig): string {
  if (status === 'idle') return formatDuration(getInitialSeconds(config));
  if (status === 'finished') return formatDuration(timerState.workMs / 1000);
  if (timerState.phase === 'countdown') return String(timerState.displaySeconds);
  return formatDuration(timerState.displaySeconds);
}

function getInitialSeconds(config: TimerConfig): number {
  switch (config.mode) {
    case 'forTime':
      return 0;
    case 'amrap':
      return config.duration;
    case 'emom':
      return config.interval;
    case 'interval':
      return config.work;
  }
}

function getRoundMarksLabel(roundMarks: number[], targetRounds: number | null): string {
  const lastMark = roundMarks.at(-1);
  // A blank line keeps the layout still when the first round is marked.
  if (lastMark === undefined) return ' ';
  const lastSplitMs = lastMark - (roundMarks.at(-2) ?? 0);
  return labels.roundsMarked(roundMarks.length, targetRounds, formatDuration(lastSplitMs / 1000));
}

const useStyles = createThemedStyles((colors) => ({
  screen: { flex: 1 },
  // Lines the close icon up with the content edge, past the padding of its touch area.
  header: { flexDirection: 'row', alignItems: 'center', marginHorizontal: -10 },
  headerSpacer: { width: 44 },
  title: { flex: 1, textAlign: 'center', fontFamily: fonts.semiBold, fontSize: 24 },
  body: { flex: 1 },
  landscapeBody: { flexDirection: 'row' },
  clock: { alignItems: 'center', justifyContent: 'center', paddingVertical: 8 },
  expandedClock: { flex: 1 },
  phase: { fontFamily: fonts.semiBold, fontSize: 28 },
  rounds: { fontFamily: fonts.semiBold, fontSize: 24, textAlign: 'center' },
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
