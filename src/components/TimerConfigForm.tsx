import { View } from 'react-native';

import { formatDuration } from '@/domain/format';
import type { TimerConfig } from '@/domain/timer';
import { createThemedStyles } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';

import { Stepper } from './Stepper';

const MAX_MINUTES = 180;
const MAX_INTERVAL_SECONDS = 30 * 60;
const MAX_ROUNDS = 99;

type TimerConfigFormProps = { config: TimerConfig; onChange: (config: TimerConfig) => void };

export function TimerConfigForm(props: TimerConfigFormProps) {
  const styles = useStyles();
  return (
    <View style={styles.card}>
      <TimerFields {...props} />
    </View>
  );
}

function TimerFields({ config, onChange }: TimerConfigFormProps) {
  const strings = useStrings();
  switch (config.mode) {
    case 'forTime':
      return (
        <Stepper
          label={strings.timer.timeCap}
          value={(config.timeCap ?? 0) / 60}
          min={0}
          max={MAX_MINUTES}
          formatValue={(minutes) =>
            minutes === 0 ? strings.common.off : strings.common.minutes(minutes)
          }
          onChange={(minutes) =>
            onChange({ ...config, timeCap: minutes === 0 ? null : minutes * 60 })
          }
        />
      );
    case 'amrap':
      return (
        <Stepper
          label={strings.timer.duration}
          value={config.duration / 60}
          min={1}
          max={MAX_MINUTES}
          formatValue={strings.common.minutes}
          onChange={(minutes) => onChange({ ...config, duration: minutes * 60 })}
        />
      );
    case 'emom':
      return (
        <>
          <Stepper
            label={strings.timer.every}
            value={config.interval}
            step={15}
            min={15}
            max={MAX_INTERVAL_SECONDS}
            formatValue={formatDuration}
            onChange={(interval) => onChange({ ...config, interval })}
          />
          <RoundsStepper
            value={config.rounds}
            onChange={(rounds) => onChange({ ...config, rounds })}
          />
        </>
      );
    case 'interval':
      return (
        <>
          <Stepper
            label={strings.timer.work}
            value={config.work}
            step={5}
            min={5}
            max={MAX_INTERVAL_SECONDS}
            formatValue={formatDuration}
            onChange={(work) => onChange({ ...config, work })}
          />
          <Stepper
            label={strings.timer.rest}
            value={config.rest}
            step={5}
            min={0}
            max={MAX_INTERVAL_SECONDS}
            formatValue={formatDuration}
            onChange={(rest) => onChange({ ...config, rest })}
          />
          <RoundsStepper
            value={config.rounds}
            onChange={(rounds) => onChange({ ...config, rounds })}
          />
        </>
      );
  }
}

function RoundsStepper({ value, onChange }: { value: number; onChange: (rounds: number) => void }) {
  const strings = useStrings();
  return (
    <Stepper
      label={strings.timer.rounds}
      value={value}
      min={1}
      max={MAX_ROUNDS}
      onChange={onChange}
    />
  );
}

const useStyles = createThemedStyles((colors) => ({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
}));
