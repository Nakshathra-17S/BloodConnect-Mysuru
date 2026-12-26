export const DONATION_GAP_DAYS = 90;

/**
 * Strictly validates Mysuru District pincodes (570001 - 571999).
 */
export function isValidMysuruPincode(pincode: string): boolean {
  return /^57[01]\d{3}$/.test(pincode.trim());
}

/**
 * Validates Indian 10-digit mobile number (with or without +91).
 */
export function normalizeIndianPhone(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  const local = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  if (!/^[6-9]\d{9}$/.test(local)) {
    return null;
  }
  return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
}

/**
 * Masks phone number until a donor accepts the request.
 * Example: "+91 98452 71840" -> "+91 98*** **840"
 */
export function maskPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const local = digits.length >= 10 ? digits.slice(-10) : digits;
  if (local.length < 10) return '+91 ***** *****';
  return `+91 ${local.slice(0, 2)}*** **${local.slice(7)}`;
}

/**
 * Computes days elapsed since last blood donation and whether the 90-day gap rule is satisfied.
 */
export function evaluate90DayGap(lastDonationDate: string | null): {
  eligible: boolean;
  daysSince: number | null;
  daysRemaining: number;
  nextEligibleDate: string | null;
} {
  if (!lastDonationDate) {
    return {
      eligible: true,
      daysSince: null,
      daysRemaining: 0,
      nextEligibleDate: null,
    };
  }

  const last = new Date(lastDonationDate);
  if (Number.isNaN(last.getTime())) {
    return {
      eligible: true,
      daysSince: null,
      daysRemaining: 0,
      nextEligibleDate: null,
    };
  }

  const now = new Date();
  const diffMs = now.getTime() - last.getTime();
  const daysSince = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const daysRemaining = Math.max(0, DONATION_GAP_DAYS - daysSince);
  const nextDate = new Date(last.getTime() + DONATION_GAP_DAYS * 24 * 60 * 60 * 1000);

  return {
    eligible: daysSince >= DONATION_GAP_DAYS,
    daysSince,
    daysRemaining,
    nextEligibleDate: nextDate.toISOString().split('T')[0],
  };
}

/**
 * Formats remaining milliseconds into HH:MM:SS for emergency countdowns.
 */
export function formatCountdown(expiresAtIso: string, nowMs: number): {
  label: string;
  expired: boolean;
  underOneHour: boolean;
} {
  const diff = new Date(expiresAtIso).getTime() - nowMs;
  if (diff <= 0) {
    return { label: '00:00:00', expired: true, underOneHour: true };
  }
  const totalSec = Math.floor(diff / 1000);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    label: `${pad(hrs)}:${pad(mins)}:${pad(secs)}`,
    expired: false,
    underOneHour: totalSec < 3600,
  };
}
