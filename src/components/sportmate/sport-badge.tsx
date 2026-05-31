import { View } from 'react-native';

import { SportColors } from '@/constants/sportmate-theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AppText } from '@/components/sportmate/app-text';

type Sport = 'Padel' | 'Pickle' | 'Tennis';

const SPORT_EMOJI: Record<Sport, string> = {
  Padel: '🎾',
  Pickle: '🏓',
  Tennis: '🎾',
};

export function SportBadge({ sport }: { sport: Sport }) {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const palette =
    sport === 'Padel'
      ? SportColors.padel
      : sport === 'Pickle'
        ? SportColors.pickle
        : SportColors.tennis;

  const color = isDark ? palette.dark : palette.light;
  const bg = isDark ? palette.bg_dark : palette.bg_light;
  const border = isDark ? palette.border_dark : palette.border_light;

  return (
    <View
      style={{
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: 9,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: bg,
        borderWidth: 1,
        borderColor: border,
      }}>
      <AppText style={{ fontSize: 11 }}>{SPORT_EMOJI[sport]}</AppText>
      <AppText variant="label" style={{ color, letterSpacing: 0.3 }}>
        {sport}
      </AppText>
    </View>
  );
}
