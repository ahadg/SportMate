import { Platform, View } from 'react-native';

import { useSportmateTheme } from '@/constants/sportmate-theme';
import { AppText } from '@/components/sportmate/app-text';

const isWeb = Platform.OS === 'web';

// 8 rich gradient pairs — assigned by hashing initials so each person is consistent
const GRADIENTS = [
  { web: 'linear-gradient(135deg,#7C3AED,#4F46E5)', solid: '#7C3AED' },  // violet-indigo
  { web: 'linear-gradient(135deg,#DB2777,#7C3AED)', solid: '#DB2777' },  // pink-violet
  { web: 'linear-gradient(135deg,#059669,#0284C7)', solid: '#059669' },  // emerald-sky
  { web: 'linear-gradient(135deg,#D97706,#DC2626)', solid: '#D97706' },  // amber-red
  { web: 'linear-gradient(135deg,#0284C7,#6D28D9)', solid: '#0284C7' },  // sky-violet
  { web: 'linear-gradient(135deg,#16A34A,#0F766E)', solid: '#16A34A' },  // green-teal
  { web: 'linear-gradient(135deg,#EF4444,#F97316)', solid: '#EF4444' },  // red-orange
  { web: 'linear-gradient(135deg,#8B5CF6,#EC4899)', solid: '#8B5CF6' },  // purple-pink
] as const;

function pickGradient(initials: string) {
  let h = 0;
  for (let i = 0; i < initials.length; i++) h = (h * 31 + initials.charCodeAt(i)) & 0xffff;
  return GRADIENTS[h % GRADIENTS.length]!;
}

export function AvatarBadge({
  initials,
  size = 48,
  showOnline = false,
  heroMode = false,
}: {
  initials: string;
  size?: number;
  showOnline?: boolean;
  heroMode?: boolean;
}) {
  const theme = useSportmateTheme();
  const dotSize = Math.round(size * 0.27);
  const grad = pickGradient(initials);

  const bgStyle = isWeb
    ? { backgroundImage: grad.web }
    : { backgroundColor: grad.solid };

  return (
    <View style={{ width: size, height: size }}>
      <View
        style={[
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            ...(heroMode
              ? { borderWidth: 2, borderColor: 'rgba(255,255,255,0.30)' }
              : {}),
          },
          bgStyle as object,
        ]}>
        <AppText
          variant="label"
          style={{
            fontSize: size * 0.32,
            lineHeight: size * 0.38,
            color: '#FFFFFF',
            fontWeight: '800',
            letterSpacing: 0.3,
          }}>
          {initials}
        </AppText>
      </View>

      {showOnline && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: theme.online,
            borderWidth: 2,
            borderColor: heroMode ? '#080A12' : theme.canvas,
          }}
        />
      )}
    </View>
  );
}
