import { router } from 'expo-router';

import { useStrings } from '@/hooks/useStrings';

import { Button } from './Button';
import { EmptyState } from './EmptyState';

export function HeroNotFound() {
  const strings = useStrings();
  return (
    <EmptyState title={strings.heroes.notFoundTitle}>
      <Button label={strings.heroes.browse} onPress={() => router.navigate('/heroes')} />
    </EmptyState>
  );
}
