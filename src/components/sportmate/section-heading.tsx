import { type ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/sportmate/app-text';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  aside,
  inverse,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  aside?: ReactNode;
  inverse?: boolean;
}) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: 16,
      }}>
      <View style={{ flex: 1, gap: 4 }}>
        {eyebrow ? (
          <AppText
            variant="eyebrow"
            tone={inverse ? 'faint' : 'accent'}
            style={inverse ? { color: 'rgba(255,255,255,0.50)' } : undefined}>
            {eyebrow}
          </AppText>
        ) : null}
        <AppText
          variant="headline"
          tone={inverse ? 'inverse' : 'ink'}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText
            tone={inverse ? 'muted' : 'muted'}
            variant="caption"
            style={inverse ? { color: 'rgba(255,255,255,0.55)' } : undefined}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {aside}
    </View>
  );
}
