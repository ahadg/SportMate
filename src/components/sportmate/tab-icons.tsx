// Native tab icons using SF Symbols (iOS/macOS)
import { SymbolView } from 'expo-symbols';

type IconProps = { color: string; size?: number };

export function HomeIcon({ color, size = 22 }: IconProps) {
  return <SymbolView name="house.fill" style={{ width: size, height: size }} tintColor={color} type="monochrome" />;
}

export function PlayersIcon({ color, size = 22 }: IconProps) {
  return <SymbolView name="person.2.fill" style={{ width: size, height: size }} tintColor={color} type="monochrome" />;
}

export function CourtsIcon({ color, size = 22 }: IconProps) {
  return <SymbolView name="sportscourt.fill" style={{ width: size, height: size }} tintColor={color} type="monochrome" />;
}

export function GroupsIcon({ color, size = 22 }: IconProps) {
  return <SymbolView name="bubble.left.and.bubble.right.fill" style={{ width: size, height: size }} tintColor={color} type="monochrome" />;
}

export function ProfileIcon({ color, size = 22 }: IconProps) {
  return <SymbolView name="person.circle.fill" style={{ width: size, height: size }} tintColor={color} type="monochrome" />;
}
