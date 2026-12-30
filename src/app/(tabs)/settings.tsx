import { Linking, Platform, StyleSheet, Switch, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { ScreenTitle } from '@/components/ScreenTitle';
import { SectionTitle } from '@/components/SectionTitle';
import { SegmentedControl, type SegmentOption } from '@/components/SegmentedControl';
import { Stepper } from '@/components/Stepper';
import { TabScrollView } from '@/components/TabScrollView';
import { colors } from '@/constants/theme';
import type { WeightUnit } from '@/domain/loads';
import { strings } from '@/i18n/ptBR';
import { exportBackup, pickBackup } from '@/services/backup';
import { showDialog } from '@/state/dialog';
import { getAppState, mergeBackup, updateSettings, useAppState } from '@/state/store';

const labels = strings.settings;
const DOCS_URL = 'https://github.com/julianosirtori/hero-timer/blob/main';
const unitOptions: SegmentOption<WeightUnit>[] = [
  { value: 'kg', label: labels.kilograms },
  { value: 'lb', label: labels.pounds },
];

async function handleExport() {
  try {
    const { results, favoriteIds } = getAppState();
    await exportBackup({ results, favoriteIds });
  } catch {
    showDialog({ title: labels.exportFailedTitle, message: labels.exportFailedMessage });
  }
}

async function handleImport() {
  try {
    const backup = await pickBackup();
    if (!backup) return;
    const addedCount = mergeBackup(backup);
    showDialog({ title: labels.importedTitle, message: labels.importedMessage(addedCount) });
  } catch {
    showDialog({ title: labels.importFailedTitle, message: labels.importFailedMessage });
  }
}

async function openDocument(fileName: string) {
  try {
    await Linking.openURL(`${DOCS_URL}/${fileName}`);
  } catch {
    showDialog({ title: labels.linkFailedTitle, message: labels.linkFailedMessage });
  }
}

export default function SettingsScreen() {
  const settings = useAppState((state) => state.settings);

  return (
    <TabScrollView>
      <ScreenTitle>{strings.tabs.settings}</ScreenTitle>

      <View style={styles.section}>
        <SectionTitle>{labels.loads}</SectionTitle>
        <SegmentedControl
          options={unitOptions}
          value={settings.weightUnit}
          onChange={(weightUnit) => updateSettings({ weightUnit })}
        />
      </View>

      <View style={styles.section}>
        <SectionTitle>{labels.timer}</SectionTitle>
        <View style={styles.card}>
          <Stepper
            label={labels.countdown}
            value={settings.countdownSeconds}
            step={5}
            min={0}
            max={60}
            formatValue={(seconds) =>
              seconds === 0 ? strings.common.off : strings.common.seconds(seconds)
            }
            onChange={(countdownSeconds) => updateSettings({ countdownSeconds })}
          />
          <SwitchRow
            label={labels.sound}
            value={settings.soundEnabled}
            onChange={(soundEnabled) => updateSettings({ soundEnabled })}
          />
          <SwitchRow
            label={labels.haptics}
            value={settings.hapticsEnabled}
            onChange={(hapticsEnabled) => updateSettings({ hapticsEnabled })}
          />
        </View>
      </View>

      <View style={styles.section}>
        <SectionTitle>{labels.backup}</SectionTitle>
        <Text style={styles.description}>{labels.backupDescription}</Text>
        <Button variant="secondary" label={labels.exportBackup} onPress={handleExport} />
        <Button variant="secondary" label={labels.importBackup} onPress={handleImport} />
      </View>

      <View style={styles.section}>
        <SectionTitle>{labels.about}</SectionTitle>
        <Button
          variant="secondary"
          label={labels.privacyPolicy}
          onPress={() => openDocument('PRIVACY.md')}
        />
        <Button
          variant="secondary"
          label={labels.termsOfUse}
          onPress={() => openDocument('TERMS.md')}
        />
      </View>
    </TabScrollView>
  );
}

// React Native Web uses its own prop for the thumb color of an active switch.
const webSwitchProps = Platform.OS === 'web' ? { activeThumbColor: colors.text } : {};

type SwitchRowProps = { label: string; value: boolean; onChange: (value: boolean) => void };

function SwitchRow({ label, value, onChange }: SwitchRowProps) {
  return (
    <View style={styles.switchRow}>
      <Text style={styles.switchLabel}>{label}</Text>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.accent, false: colors.border }}
        thumbColor={colors.text}
        {...webSwitchProps}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 12, marginBottom: 12 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 56,
  },
  switchLabel: { color: colors.text, fontSize: 17 },
  description: { color: colors.textMuted, fontSize: 16, lineHeight: 23 },
});
