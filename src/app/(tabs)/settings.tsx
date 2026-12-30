import { Linking, Platform, Switch, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { ScreenTitle } from '@/components/ScreenTitle';
import { SectionTitle } from '@/components/SectionTitle';
import { SegmentedControl, type SegmentOption } from '@/components/SegmentedControl';
import { Stepper } from '@/components/Stepper';
import { TabScrollView } from '@/components/TabScrollView';
import { ACCENTS, type AccentName, type ThemeMode } from '@/constants/theme';
import type { WeightUnit } from '@/domain/loads';
import { createThemedStyles, useColors } from '@/hooks/useColors';
import { strings } from '@/i18n/ptBR';
import { exportBackup, pickBackup } from '@/services/backup';
import { showDialog } from '@/state/dialog';
import { getAppState, mergeBackup, updateSettings, useAppState } from '@/state/store';

const labels = strings.settings;
const DOCS_URL = 'https://github.com/julianosirtori/hero-timer/blob/main';
const themeOptions: SegmentOption<ThemeMode>[] = [
  { value: 'dark', label: labels.themes.dark },
  { value: 'light', label: labels.themes.light },
];
const accentNames = Object.keys(ACCENTS) as AccentName[];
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
  const styles = useStyles();
  const settings = useAppState((state) => state.settings);

  return (
    <TabScrollView>
      <ScreenTitle>{strings.tabs.settings}</ScreenTitle>

      <View style={styles.section}>
        <SectionTitle>{labels.theme}</SectionTitle>
        <SegmentedControl
          options={themeOptions}
          value={settings.theme}
          onChange={(theme) => updateSettings({ theme })}
        />
        <View accessibilityRole="radiogroup" style={styles.accents}>
          {accentNames.map((accent) => (
            <Chip
              key={accent}
              role="radio"
              label={labels.accents[accent]}
              swatch={ACCENTS[accent].accent}
              isSelected={settings.accent === accent}
              onPress={() => updateSettings({ accent })}
            />
          ))}
        </View>
      </View>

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

type SwitchRowProps = { label: string; value: boolean; onChange: (value: boolean) => void };

function SwitchRow({ label, value, onChange }: SwitchRowProps) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <View style={styles.switchRow}>
      <Text style={styles.switchLabel}>{label}</Text>
      <Switch
        accessibilityLabel={label}
        value={value}
        onValueChange={onChange}
        trackColor={{ true: colors.accent, false: colors.border }}
        thumbColor={colors.white}
        // React Native Web uses its own prop for the thumb color of an active switch.
        {...(Platform.OS === 'web' && { activeThumbColor: colors.white })}
      />
    </View>
  );
}

const useStyles = createThemedStyles((colors) => ({
  section: { gap: 12, marginBottom: 12 },
  accents: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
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
}));
