// Server-only quote calculator. Do not import this from a 'use client' file.
// It reads the private women-led setting from the environment, so that figure never reaches the browser.
import { ADVANCE_PERCENT, CATALOG, FIRST_THREE_DISCOUNT_PERCENT, FIRST_THREE_REGISTRATION_PAISE, STANDARD_REGISTRATION_PAISE, type Cadence } from './pricingContent';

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
  advancePaise: number; // due before work starts
  monthlyTotalPaise: number; // billed monthly, not part of the advance
};

export type QuoteResult = { ok: true; quote: Quote } | { ok: false; error: string };

const err = (error: string): QuoteResult => ({ ok: false, error });

// Extra percentage of the regular eligible fee, only for women-led first-three clients.
// Set WOMEN_LED_EXTRA_PERCENT (0 to 50) in the server environment. Unset means no extra discount.
const womenLedPercent = () => {
  const n = Number(process.env.WOMEN_LED_EXTRA_PERCENT);
  return Number.isFinite(n) && n > 0 && n <= 50 ? n : 0;
};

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

  const firstThreeDiscountPaise = input.firstThreeSlot ? Math.round((eligiblePaise * FIRST_THREE_DISCOUNT_PERCENT) / 100) : 0;
  let womenLedBenefitPaise = 0;
  if (input.firstThreeSlot && input.womenLed) {
    womenLedBenefitPaise = Math.round((eligiblePaise * womenLedPercent()) / 100);
    womenLedBenefitPaise = Math.min(womenLedBenefitPaise, eligiblePaise - firstThreeDiscountPaise);
  }
  const oneTimeAfterDiscountPaise = oneTimeSubtotalPaise - firstThreeDiscountPaise - womenLedBenefitPaise;

  let registrationFeePaise: number;
  if (input.firstThreeSlot) {
    registrationFeePaise = FIRST_THREE_REGISTRATION_PAISE;
  } else if (STANDARD_REGISTRATION_PAISE === null) {
    return err('The standard registration fee has not been set yet, so only first-three clients can be quoted.');
  } else {
    registrationFeePaise = STANDARD_REGISTRATION_PAISE;
  }

  const oneTimeTotalPaise = oneTimeAfterDiscountPaise + registrationFeePaise;
  const advancePaise = Math.round((oneTimeTotalPaise * ADVANCE_PERCENT) / 100);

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
      registrationWaived: input.firstThreeSlot,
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
  return { ...rest, additionalBenefitApplied: womenLed && womenLedBenefitPaise > 0 };
}
