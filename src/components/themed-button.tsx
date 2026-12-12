import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useWidgetPreferences } from '@/hooks/use-widget-preferences';
import { getButtonTextColor } from '@/utils/theme-colors';

export function ThemedButton({
  label,
  onPress,
  variant = 'filled',
}: {
  label: string;
  onPress: () => void | Promise<void>;
  variant?: 'filled' | 'outlined';
}) {
  const { theme } = useWidgetPreferences();
  const outlined = variant === 'outlined';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: outlined ? 'transparent' : theme.accent,
          borderColor: theme.accent,
          opacity: pressed ? 0.72 : 1,
        },
      ]}>
      <ThemedText
        style={{ color: outlined ? theme.accent : getButtonTextColor(theme) }}
        type="smallBold">
        {label}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderCurve: 'continuous',
    borderRadius: 999,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
});
