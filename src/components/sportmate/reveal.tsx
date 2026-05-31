import { type ReactNode } from 'react';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { type StyleProp, type ViewStyle } from 'react-native';

export function Reveal({
  children,
  delay = 0,
  style,
}: {
  children: ReactNode;
  delay?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Animated.View
      entering={FadeInUp.delay(delay).duration(550).springify().damping(18).stiffness(160)}
      style={style}>
      {children}
    </Animated.View>
  );
}
