import type { PlayerPresenceState } from '@/types/sportmate';

type PresenceLike = {
  presenceState: PlayerPresenceState;
};

type PresenceWithNewFlag = PresenceLike & {
  isNew: boolean;
};

export function isLivePresenceState(presenceState: PlayerPresenceState): boolean {
  return presenceState === 'arrived' || presenceState === 'playing';
}

export function isActivePresenceState(presenceState: PlayerPresenceState): boolean {
  return presenceState !== 'standby';
}

export function isPlayerLive(player: PresenceLike): boolean {
  return isLivePresenceState(player.presenceState);
}

export function toRadarMarkerState(player: PresenceWithNewFlag): 'arrived' | 'moving' | 'new' {
  if (isLivePresenceState(player.presenceState)) {
    return 'arrived';
  }

  if (player.isNew) {
    return 'new';
  }

  return 'moving';
}
