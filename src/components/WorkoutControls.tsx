import { StyleSheet, View } from 'react-native';

import type { TimerStatus } from '@/hooks/useWorkoutTimer';
import { strings } from '@/i18n/ptBR';

import { Button } from './Button';

const labels = strings.workout;

type WorkoutControlsProps = {
  status: TimerStatus;
  isLandscape: boolean;
  canMarkRound: boolean;
  canFinish: boolean;
  canSave: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onFinish: () => void;
  onReset: () => void;
  onRestart: () => void;
  onMarkRound: () => void;
  onSave: () => void;
  onClose: () => void;
};

export function WorkoutControls({
  status,
  isLandscape,
  canMarkRound,
  ...props
}: WorkoutControlsProps) {
  return (
    <View style={[styles.container, isLandscape && styles.landscapeContainer]}>
      {canMarkRound ? (
        <Button
          variant="secondary"
          icon="add"
          label={labels.markRound}
          disabled={status === 'paused'}
          style={isLandscape ? styles.button : undefined}
          onPress={props.onMarkRound}
        />
      ) : null}
      <View style={[styles.actions, isLandscape && styles.landscapeActions]}>
        <StatusActions status={status} {...props} />
      </View>
    </View>
  );
}

type StatusActionsProps = Omit<
  WorkoutControlsProps,
  'isLandscape' | 'canMarkRound' | 'onMarkRound'
>;

function StatusActions({ status, canFinish, canSave, ...handlers }: StatusActionsProps) {
  switch (status) {
    case 'idle':
      return (
        <Button icon="play" label={labels.start} style={styles.button} onPress={handlers.onStart} />
      );
    case 'running':
      return (
        <>
          <Button
            variant="secondary"
            icon="pause"
            label={labels.pause}
            style={styles.button}
            onPress={handlers.onPause}
          />
          {canFinish ? (
            <Button
              icon="flag"
              label={labels.finish}
              style={styles.button}
              onPress={handlers.onFinish}
            />
          ) : null}
        </>
      );
    case 'paused':
      return (
        <>
          <Button
            variant="secondary"
            icon="refresh"
            label={labels.reset}
            style={styles.button}
            onPress={handlers.onReset}
          />
          <Button
            icon="play"
            label={labels.resume}
            style={styles.button}
            onPress={handlers.onResume}
          />
        </>
      );
    case 'finished':
      return (
        <>
          <Button
            variant="secondary"
            icon="refresh"
            label={labels.restart}
            style={styles.button}
            onPress={handlers.onRestart}
          />
          {canSave ? (
            <Button
              icon="checkmark"
              label={labels.save}
              style={styles.button}
              onPress={handlers.onSave}
            />
          ) : (
            <Button label={strings.common.close} style={styles.button} onPress={handlers.onClose} />
          )}
        </>
      );
  }
}

const styles = StyleSheet.create({
  container: { gap: 12 },
  landscapeContainer: { flexDirection: 'row' },
  actions: { flexDirection: 'row', gap: 12 },
  landscapeActions: { flex: 2 },
  button: { flex: 1, minHeight: 64 },
});
