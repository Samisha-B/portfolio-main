import { z } from 'zod';

// Single source of truth for the application questionnaire.
// The browser form and the /api/apply route both use this schema, so validation is enforced server-side.

export const SERVICE_OPTIONS = [
  'Brand Identity',
  'Website Design & Development',
  'Complete Digital Presence',
  'E-commerce Website',
  'Landing Page',
  'SEO / Search Visibility',
  'AI & Business Automation',
  'Other',
] as const;

const WEBSITE_SERVICES = ['Website Design & Development', 'Complete Digital Presence', 'E-commerce Website', 'Landing Page'];
const BRAND_SERVICES = ['Brand Identity', 'Complete Digital Presence'];

export const needsWebsiteQuestions = (services: readonly string[]) => services.some((s) => WEBSITE_SERVICES.includes(s));
export const needsBrandQuestions = (services: readonly string[]) => services.some((s) => BRAND_SERVICES.includes(s));

export const YEARS_OPTIONS = ['Not yet launched', 'Under 1 year', '1 to 3 years', '3 to 5 years', 'More than 5 years'] as const;
export const TIMELINE_OPTIONS = ['As soon as possible', 'Within 1 to 2 months', 'In 3 or more months', 'Flexible'] as const;

const text = (min: number, max: number, label: string) =>
  z.string().trim().min(min, `${label} is required.`).max(max, `${label} is too long.`);
const optionalText = (max: number) => z.string().trim().max(max, 'This is too long.').optional().default('');
const optionalUrl = z
  .string()
  .trim()
  .max(300)
  .optional()
  .default('')
  .refine((v) => v === '' || /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(v), 'Enter a valid website address.');

export const applicationSchema = z
  .object({
    // A. About you
    fullName: text(2, 100, 'Full name'),
    email: z.string().trim().toLowerCase().email('Enter a valid email address.').max(200),
    phone: z.string().trim().regex(/^[0-9+()\-\s]{7,20}$/, 'Enter a valid phone or WhatsApp number.'),
    role: text(2, 100, 'Your role'),

    // B. About your business
    businessName: text(2, 150, 'Business name'),
    industry: text(2, 120, 'Industry or category'),
    location: text(2, 150, 'Business location'),
    website: optionalUrl,
    social: optionalText(500),
    yearsOperating: z.enum(YEARS_OPTIONS, { errorMap: () => ({ message: 'Choose one option.' }) }),
    operationalStatus: z.enum(['operational', 'launching_soon'], { errorMap: () => ({ message: 'Choose one option.' }) }),

    // C. Ownership
    womenLed: z.enum(['yes', 'no'], { errorMap: () => ({ message: 'Choose one option.' }) }),
    womenLedInfo: optionalText(500),

    // D. What do you need?
    services: z.array(z.enum(SERVICE_OPTIONS)).min(1, 'Choose at least one option.').max(8),
    otherService: optionalText(200),

    // E. Project requirements
    currentNeeds: text(10, 1500, 'This answer'),
    biggestChallenge: text(10, 1500, 'This answer'),
    wantToBuild: text(10, 1500, 'This answer'),
    targetAudience: text(5, 800, 'Target audience'),
    brandAssets: z.enum(['yes', 'partly', 'no']).optional(),
    contentReady: z.enum(['yes', 'partly', 'no']).optional(),
    inspiration: optionalText(800),
    features: optionalText(1000),

    // F. Budget and timeline
    budget: text(2, 120, 'Expected budget'),
    startDate: optionalText(60),
    launchTimeline: z.enum(TIMELINE_OPTIONS, { errorMap: () => ({ message: 'Choose one option.' }) }),
    additionalInfo: optionalText(1500),

    // G. Final review
    consentPrivacy: z.literal(true, { errorMap: () => ({ message: 'Please accept the privacy policy.' }) }),
    confirmAccurate: z.literal(true, { errorMap: () => ({ message: 'Please confirm your information is accurate.' }) }),
    agreeTerms: z.literal(true, { errorMap: () => ({ message: 'Please agree to the terms.' }) }),

    // Honeypot: real visitors never fill this in.
    company: z.string().max(0).optional().default(''),
  })
  .superRefine((d, ctx) => {
    if (d.womenLed === 'yes' && d.womenLedInfo.length < 10) {
      ctx.addIssue({ code: 'custom', path: ['womenLedInfo'], message: 'Briefly tell us how the business is women-led.' });
    }
    if (d.services.includes('Other') && d.otherService.length < 3) {
      ctx.addIssue({ code: 'custom', path: ['otherService'], message: 'Tell us what else you need.' });
    }
    if (needsWebsiteQuestions(d.services) && !d.contentReady) {
      ctx.addIssue({ code: 'custom', path: ['contentReady'], message: 'Choose one option.' });
    }
    if (needsBrandQuestions(d.services) && !d.brandAssets) {
      ctx.addIssue({ code: 'custom', path: ['brandAssets'], message: 'Choose one option.' });
    }
  });

export type ApplicationInput = z.input<typeof applicationSchema>;
export type ApplicationData = z.output<typeof applicationSchema>;
