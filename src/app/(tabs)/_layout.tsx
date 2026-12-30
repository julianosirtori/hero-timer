import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { IconName } from '@/components/IconButton';
import { fonts } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { useStrings } from '@/hooks/useStrings';

const TAB_BAR_HEIGHT = 62;

function createTabIcon(name: IconName) {
  return function TabIcon({ color }: { color: ColorValue }) {
    return <Ionicons name={name} size={24} color={color as string} />;
  };
}

export default function TabLayout() {
  const colors = useColors();
  const strings = useStrings();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        tabBarStyle: {
          height: TAB_BAR_HEIGHT + insets.bottom,
          paddingTop: 4,
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.accentText,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontFamily: fonts.semiBold, fontSize: 14, lineHeight: 18 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: strings.tabs.timer, tabBarIcon: createTabIcon('stopwatch') }}
      />
      <Tabs.Screen
        name="heroes"
        options={{ title: strings.tabs.heroes, tabBarIcon: createTabIcon('barbell') }}
      />
      <Tabs.Screen
        name="records"
        options={{ title: strings.tabs.records, tabBarIcon: createTabIcon('trophy') }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: strings.tabs.settings, tabBarIcon: createTabIcon('settings-sharp') }}
      />
    </Tabs>
  );
}
