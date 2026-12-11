import { COLORS } from './theme';

export const TONES = {
  soon:    { bg: COLORS.soonBg,    fg: COLORS.expire },
  later:   { bg: COLORS.laterBg,   fg: COLORS.brandGreen },
  expired: { bg: COLORS.expiredBg, fg: COLORS.danger },
};

export const toneFor = (days: number) =>
  days < 0 ? TONES.expired : days <= 3 ? TONES.soon : TONES.later;