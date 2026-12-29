import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import {
  BACKUP_MIME_TYPE,
  getBackupFileName,
  parseBackup,
  serializeBackup,
  type Backup,
} from './backupFormat';

export async function exportBackup(backup: Backup) {
  const file = new File(Paths.cache, getBackupFileName());
  file.create({ overwrite: true });
  file.write(serializeBackup(backup));
  await Sharing.shareAsync(file.uri, { mimeType: BACKUP_MIME_TYPE, UTI: 'public.json' });
}

/** Resolves to null when the user cancels the file picker. */
export async function pickBackup(): Promise<Backup | null> {
  const selection = await DocumentPicker.getDocumentAsync({
    type: [BACKUP_MIME_TYPE, 'text/plain'],
    copyToCacheDirectory: true,
  });
  if (selection.canceled) return null;
  return parseBackup(await new File(selection.assets[0].uri).text());
}
