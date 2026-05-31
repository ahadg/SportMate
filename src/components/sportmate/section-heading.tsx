import { type ReactNode } from 'react';
import { View } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  aside,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  aside?: ReactNode;
}) {
  const theme = useSportmateTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 12,
      }}>
      <View style={{ flex: 1, gap: 4 }}>
        {eyebrow ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View
              style={{
                width: 3,
                height: 12,
                borderRadius: 2,
                backgroundColor: theme.accent,
              }}
            />
            <AppText variant="eyebrow" tone="accent">
              {eyebrow}
            </AppText>
          </View>
        ) : null}
        <AppText variant="headline">{title}</AppText>
        {subtitle ? (
          <AppText tone="muted" variant="caption">
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {aside}
    </View>
  );
}
