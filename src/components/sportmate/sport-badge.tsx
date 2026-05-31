import { View } from 'react-native';

import { SportColors } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

type Sport = keyof typeof SportColors;

export function SportBadge({ sport, small }: { sport: Sport; small?: boolean }) {
  const c = SportColors[sport];

  return (
    <View
      style={{
        alignSelf: 'flex-start',
        paddingHorizontal: small ? 8 : 10,
        paddingVertical: small ? 3 : 4,
        borderRadius: 6,
        backgroundColor: c.bg,
      }}>
      <AppText
        variant="label"
        style={{ color: c.text, fontSize: small ? 10 : 11, letterSpacing: 0.4 }}>
        {sport}
      </AppText>
    </View>
  );
}
