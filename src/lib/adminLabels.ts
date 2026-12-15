export const APPLICATION_STATUSES = ['new', 'under_review', 'approved', 'awaiting_registration', 'awaiting_payment', 'registered', 'rejected'] as const;

export const STATUS_LABELS: Record<string, string> = {
  new: 'New application',
  under_review: 'Under review',
  approved: 'Approved',
  awaiting_registration: 'Awaiting registration',
  awaiting_payment: 'Awaiting payment',
  registered: 'Registered',
  rejected: 'Rejected',
};

export const PAYMENT_LABELS: Record<string, string> = {
  none: 'No payment yet',
  pending: 'Pending',
  paid: 'Paid',
  failed: 'Failed',
  cancelled: 'Cancelled',
};

export const SLOT_LABELS: Record<string, string> = {
  available: 'Available',
  booked: 'Booked',
  in_progress: 'In progress',
  completed: 'Completed',
};

export const ANSWER_LABELS: [string, string][] = [
  ['fullName', 'Full name'], ['email', 'Email'], ['phone', 'Phone / WhatsApp'], ['role', 'Role'],
  ['businessName', 'Business'], ['industry', 'Industry'], ['location', 'Location'], ['website', 'Website'], ['social', 'Social links'],
  ['yearsOperating', 'Operating for'], ['operationalStatus', 'Operational status'],
  ['womenLed', 'Women-led'], ['womenLedInfo', 'Women-led details'],
  ['services', 'Services'], ['otherService', 'Other service'],
  ['currentNeeds', 'Needs help with'], ['biggestChallenge', 'Biggest challenge'], ['wantToBuild', 'Wants to build or improve'], ['targetAudience', 'Target audience'],
  ['brandAssets', 'Has brand assets'], ['contentReady', 'Content and images ready'], ['inspiration', 'Websites admired'], ['features', 'Features and integrations'],
  ['budget', 'Budget'], ['startDate', 'Preferred start date'], ['launchTimeline', 'Launch timeline'], ['additionalInfo', 'Additional information'],
  ['consentedAt', 'Consent given at'],
];

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
