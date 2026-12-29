import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import type { TimerCue } from '@/domain/timer';
import { getAppState } from '@/state/store';

const cueSources: Record<TimerCue, number> = {
  tick: require('../../assets/sounds/tick.wav'),
  go: require('../../assets/sounds/go.wav'),
  end: require('../../assets/sounds/end.wav'),
};

const hapticFeedback: Record<TimerCue, () => Promise<void>> = {
  tick: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  go: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),
  end: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
};

let players: Record<TimerCue, AudioPlayer> | null = null;

// A missed beep must never interrupt a workout, so playback errors are only logged.
const logCueError = (error: unknown) => console.warn('Failed to play cue', error);

/** Creates the players once. They live as long as the app, so beeps have no loading delay. */
export function prepareCues() {
  if (players) return;
  // Beeps are heard in silent mode and do not stop the user's music.
  setAudioModeAsync({
    playsInSilentMode: true,
    interruptionMode: 'mixWithOthers',
    shouldPlayInBackground: false,
  }).catch(logCueError);
  players = {
    tick: createAudioPlayer(cueSources.tick),
    go: createAudioPlayer(cueSources.go),
    end: createAudioPlayer(cueSources.end),
  };
}

export function playCue(cue: TimerCue) {
  const { soundEnabled, hapticsEnabled } = getAppState().settings;
  if (soundEnabled && players) {
    const player = players[cue];
    player
      .seekTo(0)
      .then(() => player.play())
      .catch(logCueError);
  }
  if (hapticsEnabled && Platform.OS !== 'web') hapticFeedback[cue]().catch(logCueError);
}
