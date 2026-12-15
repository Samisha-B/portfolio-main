// Server-only quote calculator. Do not import this from a 'use client' file.
// The women-led percentage lives here, not in the public price file, so it never reaches the browser.
import { ADVANCE_PERCENT, CATALOG, FIRST_THREE_DISCOUNT_PERCENT, type Cadence } from './pricingContent';
import { REGISTRATION_FEE_PAISE } from './commercialTerms';

// Discounts never stack. A first-three client gets the 50% offer only.
// A women-led business outside the first three gets 10% off eligible one-time project fees.
const WOMEN_LED_DISCOUNT_PERCENT = 10;

export type QuoteLineInput = {
  itemId?: string;
  label?: string; // custom lines only
  unitPaise?: number; // required for custom lines and custom-quote items; optional override for "onwards" items
  cadence?: Cadence; // custom lines only
  qty?: number;
  discountEligible?: boolean;
};

export type QuoteLine = {
  itemId: string | null;
  label: string;
  qty: number;
  unitPaise: number;
  totalPaise: number;
  cadence: Cadence;
  discountEligible: boolean;
};

export type Quote = {
  lines: QuoteLine[];
  firstThree: boolean;
  womenLed: boolean;
  oneTimeSubtotalPaise: number;
  eligiblePaise: number;
  firstThreeDiscountPaise: number;
  womenLedBenefitPaise: number; // private: never show this figure outside the admin
  oneTimeAfterDiscountPaise: number;
  registrationFeePaise: number;
  registrationWaived: boolean;
  oneTimeTotalPaise: number; // project fees after discounts plus registration fee
  advancePercent: number;
  advancePaise: number; // SUGGESTED deposit: the percentage of the whole package (one-time total plus one month of monthly services)
  monthlyTotalPaise: number; // billed monthly
};

export type QuoteResult = { ok: true; quote: Quote } | { ok: false; error: string };

const err = (error: string): QuoteResult => ({ ok: false, error });

export function buildQuote(input: { lines: QuoteLineInput[]; firstThreeSlot: boolean; womenLed: boolean }): QuoteResult {
  if (input.lines.length === 0) return err('Add at least one line to the quote.');
  if (input.lines.length > 30) return err('A quote can have at most 30 lines.');

  const lines: QuoteLine[] = [];
  for (const l of input.lines) {
    const qty = Math.floor(l.qty ?? 1);
    if (!(qty >= 1 && qty <= 20)) return err('Quantity must be between 1 and 20.');
    const override = Number.isInteger(l.unitPaise) && (l.unitPaise as number) > 0 ? (l.unitPaise as number) : undefined;
    if (override !== undefined && override > 100_000_000) return err('That amount is too large.');

    let label: string;
    let unitPaise: number;
    let cadence: Cadence = 'one_time';
    let itemId: string | null = null;

    if (l.itemId) {
      const item = CATALOG.find((x) => x.id === l.itemId);
      if (!item) return err(`Unknown item: ${l.itemId}`);
      itemId = item.id;
      label = item.name;
      cadence = item.cadence;
      if (item.custom) {
        if (!override) return err(`${item.name} needs an agreed price.`);
        unitPaise = override;
      } else if (item.from && override) {
        unitPaise = override;
      } else {
        unitPaise = item.paise;
      }
    } else {
      label = (l.label || '').trim().slice(0, 120);
      if (!label) return err('Custom lines need a label.');
      if (!override) return err(`"${label}" needs an amount.`);
      unitPaise = override;
      cadence = l.cadence === 'monthly' ? 'monthly' : 'one_time';
    }

    // Only one-time fees are discounted automatically. Retainers get their introductory terms agreed separately.
    const discountEligible = cadence === 'one_time' && (l.discountEligible ?? true);
    lines.push({ itemId, label, qty, unitPaise, totalPaise: unitPaise * qty, cadence, discountEligible });
  }

  const oneTime = lines.filter((x) => x.cadence === 'one_time');
  const oneTimeSubtotalPaise = oneTime.reduce((s, x) => s + x.totalPaise, 0);
  const eligiblePaise = lines.filter((x) => x.discountEligible).reduce((s, x) => s + x.totalPaise, 0);
  const monthlyTotalPaise = lines.filter((x) => x.cadence === 'monthly').reduce((s, x) => s + x.totalPaise, 0);

  // One discount at most: the first-three offer, otherwise the women-led discount.
  const firstThreeDiscountPaise = input.firstThreeSlot ? Math.round((eligiblePaise * FIRST_THREE_DISCOUNT_PERCENT) / 100) : 0;
  const womenLedBenefitPaise = !input.firstThreeSlot && input.womenLed ? Math.round((eligiblePaise * WOMEN_LED_DISCOUNT_PERCENT) / 100) : 0;
  const oneTimeAfterDiscountPaise = oneTimeSubtotalPaise - firstThreeDiscountPaise - womenLedBenefitPaise;

  // Registration is free for everyone for now (see commercialTerms.ts).
  const registrationFeePaise = REGISTRATION_FEE_PAISE;
  const oneTimeTotalPaise = oneTimeAfterDiscountPaise + registrationFeePaise;

  // The deposit is only a suggestion: half of the whole package. The client may pay a different amount
  // and the team confirms what was actually received.
  const advancePaise = Math.round(((oneTimeTotalPaise + monthlyTotalPaise) * ADVANCE_PERCENT) / 100);

  return {
    ok: true,
    quote: {
      lines,
      firstThree: input.firstThreeSlot,
      womenLed: input.womenLed,
      oneTimeSubtotalPaise,
      eligiblePaise,
      firstThreeDiscountPaise,
      womenLedBenefitPaise,
      oneTimeAfterDiscountPaise,
      registrationFeePaise,
      registrationWaived: registrationFeePaise === 0,
      oneTimeTotalPaise,
      advancePercent: ADVANCE_PERCENT,
      advancePaise,
      monthlyTotalPaise,
    },
  };
}

// What the applicant is allowed to see. The women-led figure is replaced by a yes or no.
export function publicQuoteView(q: Quote) {
  const { womenLedBenefitPaise, womenLed, ...rest } = q;
  return { ...rest, additionalBenefitApplied: womenLedBenefitPaise > 0 };
}
