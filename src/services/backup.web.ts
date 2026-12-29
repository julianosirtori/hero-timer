import * as DocumentPicker from 'expo-document-picker';

import {
  BACKUP_MIME_TYPE,
  getBackupFileName,
  parseBackup,
  serializeBackup,
  type Backup,
} from './backupFormat';

export async function exportBackup(backup: Backup) {
  const url = URL.createObjectURL(new Blob([serializeBackup(backup)], { type: BACKUP_MIME_TYPE }));
  const link = document.createElement('a');
  link.href = url;
  link.download = getBackupFileName();
  link.click();
  URL.revokeObjectURL(url);
}

/** Resolves to null when the user cancels the file picker. */
export async function pickBackup(): Promise<Backup | null> {
  const selection = await DocumentPicker.getDocumentAsync({
    type: [BACKUP_MIME_TYPE, 'text/plain'],
  });
  const file = selection.canceled ? undefined : selection.assets[0].file;
  return file ? parseBackup(await file.text()) : null;
}
