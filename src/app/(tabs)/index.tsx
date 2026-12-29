import { router } from 'expo-router';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { Button } from '@/components/Button';
import { ClockDigits } from '@/components/ClockDigits';
import { ScreenTitle } from '@/components/ScreenTitle';
import { SegmentedControl } from '@/components/SegmentedControl';
import { TabScrollView } from '@/components/TabScrollView';
import { TimerConfigForm } from '@/components/TimerConfigForm';
import { colors, SCREEN_PADDING } from '@/constants/theme';
import { formatDuration } from '@/domain/format';
import { getTotalDuration, TIMER_MODES } from '@/domain/timer';
import { strings } from '@/i18n/ptBR';
import { saveTimerConfig, selectTimerMode, useAppState } from '@/state/store';

const MAX_CLOCK_FONT_SIZE = 150;

const modeOptions = TIMER_MODES.map((mode) => ({
  value: mode,
  label: strings.timer.modes[mode].label,
}));

export default function TimerScreen() {
  const selectedMode = useAppState((state) => state.selectedMode);
  const config = useAppState((state) => state.timerConfigs[state.selectedMode]);
  const { width, height } = useWindowDimensions();

  const openTimer = () =>
    router.push({ pathname: '/workout', params: { config: JSON.stringify(config) } });

  return (
    <TabScrollView>
      <ScreenTitle>{strings.tabs.timer}</ScreenTitle>
      <SegmentedControl options={modeOptions} value={selectedMode} onChange={selectTimerMode} />
      <View style={styles.preview}>
        <ClockDigits
          value={formatDuration(getTotalDuration(config) ?? 0)}
          maxWidth={width - SCREEN_PADDING * 2}
          maxFontSize={Math.min(MAX_CLOCK_FONT_SIZE, height * 0.25)}
          color={colors.text}
        />
        <Text style={styles.description}>{strings.timer.modes[selectedMode].description}</Text>
      </View>
      <TimerConfigForm config={config} onChange={saveTimerConfig} />
      <Button label={strings.timer.open} icon="play" onPress={openTimer} />
    </TabScrollView>
  );
}

const styles = StyleSheet.create({
  preview: { alignItems: 'center', gap: 4 },
  description: { color: colors.textMuted, fontSize: 16, lineHeight: 22, textAlign: 'center' },
});
