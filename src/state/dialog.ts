import { useSyncExternalStore } from 'react';

export type DialogOptions = {
  title: string;
  message: string;
  /** Present on confirmation dialogs; plain notices only have a dismiss button. */
  confirmation?: { label: string; onConfirm: () => void };
};

let currentDialog: DialogOptions | null = null;
const listeners = new Set<() => void>();

function setDialog(dialog: DialogOptions | null) {
  currentDialog = dialog;
  listeners.forEach((notify) => notify());
}

export const showDialog = (options: DialogOptions) => setDialog(options);
export const dismissDialog = () => setDialog(null);

const getSnapshot = () => currentDialog;

export function useDialog(): DialogOptions | null {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot,
    getSnapshot,
  );
}
