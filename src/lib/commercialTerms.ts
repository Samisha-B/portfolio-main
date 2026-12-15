// Commercial settings and the terms shown to the public. Edit here.
// Registration is free for everyone for now. To bring it back later, change REGISTRATION_FEE_PAISE
// (in paise) and update the first term below.

export const REGISTRATION_FEE_PAISE = 0;

// A payment link stops working this many days after the quote was last saved or the link regenerated.
export const PAY_LINK_VALID_DAYS = 14;
export const payLinkExpiry = (createdAt: string | null | undefined) =>
  createdAt ? new Date(new Date(createdAt).getTime() + PAY_LINK_VALID_DAYS * 86_400_000) : null;

export const COMMERCIAL_TERMS = [
  'Registration is free for now.',
  'The first-three-client offer is a flat 50% off eligible initial project fees. Monthly retainers have their introductory period and renewal price agreed separately.',
  'A project advance (suggested 50%) is paid before work starts. The remaining payment follows the agreed project milestones.',
  'Domain and hosting are charged separately.',
  'Third-party subscriptions are charged separately.',
  'Advertising budget is paid separately by the client.',
  'GST is additional, where applicable.',
];
