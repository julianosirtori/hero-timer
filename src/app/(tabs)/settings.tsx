import { Linking, Platform, Switch, Text, View } from 'react-native';

import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { ScreenTitle } from '@/components/ScreenTitle';
import { SectionTitle } from '@/components/SectionTitle';
import { SegmentedControl, type SegmentOption } from '@/components/SegmentedControl';
import { Stepper } from '@/components/Stepper';
import { TabScrollView } from '@/components/TabScrollView';
import { ACCENTS, type AccentName } from '@/constants/theme';
import { createThemedStyles, useColors } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';
import type { Language, Strings } from '@/i18n/translations';
import { exportBackup, pickBackup } from '@/services/backup';
import { showDialog } from '@/state/dialog';
import { getAppState, mergeBackup, updateSettings, useAppState } from '@/state/store';

type Labels = Strings['settings'];

const DOCS_URL = 'https://github.com/julianosirtori/hero-timer/blob/main';
const languageOptions: SegmentOption<Language>[] = [
  { value: 'pt-BR', label: 'Português' },
  { value: 'en', label: 'English' },
];
const accentNames = Object.keys(ACCENTS) as AccentName[];

async function handleExport(labels: Labels) {
  try {
    const { results, favoriteIds } = getAppState();
    await exportBackup({ results, favoriteIds });
  } catch {
    showDialog({ title: labels.exportFailedTitle, message: labels.exportFailedMessage });
  }
}

async function handleImport(labels: Labels) {
  try {
    const backup = await pickBackup();
    if (!backup) return;
    const addedCount = mergeBackup(backup);
    showDialog({ title: labels.importedTitle, message: labels.importedMessage(addedCount) });
  } catch {
    showDialog({ title: labels.importFailedTitle, message: labels.importFailedMessage });
  }
}

async function openDocument(fileName: string, labels: Labels) {
  try {
    await Linking.openURL(`${DOCS_URL}/${fileName}`);
  } catch {
    showDialog({ title: labels.linkFailedTitle, message: labels.linkFailedMessage });
  }
}

export default function SettingsScreen() {
  const styles = useStyles();
  const strings = useStrings();
  const labels = strings.settings;
  const settings = useAppState((state) => state.settings);

  return (
    <TabScrollView>
      <ScreenTitle>{strings.tabs.settings}</ScreenTitle>

      <View style={styles.section}>
        <SectionTitle>{labels.language}</SectionTitle>
        <SegmentedControl
          options={languageOptions}
          value={settings.language}
          onChange={(language) => updateSettings({ language })}
        />
      </View>

      <View style={styles.section}>
        <SectionTitle>{labels.theme}</SectionTitle>
        <SegmentedControl
          options={[
            { value: 'dark', label: labels.themes.dark },
            { value: 'light', label: labels.themes.light },
          ]}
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
          options={[
            { value: 'kg', label: labels.kilograms },
            { value: 'lb', label: labels.pounds },
          ]}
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
        <Button
          variant="secondary"
          label={labels.exportBackup}
          onPress={() => handleExport(labels)}
        />
        <Button
          variant="secondary"
          label={labels.importBackup}
          onPress={() => handleImport(labels)}
        />
      </View>

      <View style={styles.section}>
        <SectionTitle>{labels.about}</SectionTitle>
        <Button
          variant="secondary"
          label={labels.privacyPolicy}
          onPress={() => openDocument('PRIVACY.md', labels)}
        />
        <Button
          variant="secondary"
          label={labels.termsOfUse}
          onPress={() => openDocument('TERMS.md', labels)}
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
