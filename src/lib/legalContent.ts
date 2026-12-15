// Legal page copy. Edit here; pages only render it.
// IMPORTANT: this is a working draft. Have it reviewed by a qualified professional before launch,
// then set LEGAL_DRAFT to false to remove the notice shown on both pages.

export const LEGAL_DRAFT = true;
export const LEGAL_UPDATED = 'December 2026';

export type LegalSection = { h: string; p: string[] };

export const privacy = {
  eyebrow: 'Legal',
  title: 'Privacy policy',
  intro: 'What we collect when you contact or apply to Sang Froid, why we collect it, and how we look after it.',
  sections: [
    {
      h: 'What we collect',
      p: [
        'When you send an enquiry we collect the details you enter: your name, business name, email address, optional phone or WhatsApp number, your website or social links if you add them, and your message.',
        'When you apply for our launch offer we will also collect information about your business and project, such as your role, industry, location, services needed, requirements, budget and timeline. If you tell us your business is women-led, we ask only for the information needed to check eligibility for any additional benefit.',
        'If you pay a deposit, we collect the transaction reference you enter, the amount, and, if you choose to give it, the name on the paying account. We do not collect or store your card, bank or UPI login details.',
        'We collect only what we need to respond and assess a project.',
      ],
    },
    {
      h: 'How we use it',
      p: [
        'We use your information to reply to you, review your enquiry or application, prepare a relevant next step, confirm your payment and, if you become a client, deliver the agreed work.',
        'We do not sell your information, and we do not use it for unrelated marketing without your agreement.',
      ],
    },
    {
      h: 'Who can see it',
      p: [
        'Only authorised members of the Sang Froid team can access enquiry, application and payment records.',
        'We use service providers to run the website, store data and, when email is enabled, send messages, such as our hosting, database and email delivery providers. They process data on our behalf. Payments are made from your own UPI or banking app to our account, so card and banking credentials never pass through this website.',
      ],
    },
    {
      h: 'How long we keep it',
      p: ['We keep enquiry, application and payment information for as long as it is needed to respond, assess your project, meet our accounting and legal obligations, and then delete or anonymise it.'],
    },
    {
      h: 'Your choices',
      p: ['You can ask us to see, correct or delete the information we hold about you, or to stop contacting you, by emailing us or using the contact page. We may need to keep payment records where the law requires it.'],
    },
    {
      h: 'Cookies and analytics',
      p: ['If we add analytics to understand how the site is used, we will choose privacy-conscious tools and update this page to describe them.'],
    },
    {
      h: 'Changes to this policy',
      p: ['We will update this page if our practices change. The date at the top shows when it was last revised.'],
    },
  ] as LegalSection[],
};

export const terms = {
  eyebrow: 'Legal',
  title: 'Terms',
  intro: 'The basic terms for using this website, sending an enquiry and applying for our launch offer.',
  sections: [
    {
      h: 'Using this website',
      p: ['This website is provided to describe Sang Froid and its services. Content is for general information and may change. Our concept projects are self-initiated and are labelled as such.'],
    },
    {
      h: 'Enquiries and applications',
      p: [
        'Sending an enquiry or an application does not create a client agreement and does not guarantee a place or a price. We review each submission and may decline it.',
        'Please make sure the information you give is accurate and that you have the right to share it.',
      ],
    },
    {
      h: 'First-three-clients launch offer',
      p: [
        'The launch offer applies to the first three client slots, not to the first three applicants. A slot is assigned only after an application has been reviewed and accepted.',
        'The offer includes a 50% discount on eligible one-time project fees and a waived registration fee for those three clients. Monthly or recurring services are not discounted automatically. Once all three slots are claimed, the offer closes and cannot be claimed by anyone else.',
        'Women-led businesses may be eligible for an additional benefit. Eligibility and the nature of any benefit are confirmed to the applicant individually after review. They are not guaranteed, and they do not combine with the launch discount unless we confirm otherwise in writing.',
      ],
    },
    {
      h: 'Fees and payment',
      p: [
        'Applicable fees, discounts and the final payable amount are shown on your fee summary before you pay. To begin, a 50% deposit of the package total is payable. The package total is the one-time fees after any discount, plus the first month of any monthly service. The balance is payable against the project milestones agreed in writing. GST is additional where it applies.',
        'Payment is made by UPI. A registration or booking is confirmed only after we have verified the payment in our account, and we may ask for the transaction reference to do so. We may agree different payment arrangements in writing.',
        'Project scope, timelines, revisions and third-party costs such as domains, hosting and paid plugins are agreed in writing for each project. Whether a deposit is refundable is set out in the project agreement.',
      ],
    },
    {
      h: 'Ownership of work',
      p: ['Ownership and usage rights for delivered work are set out in the project agreement. Until final payment is received, we keep ownership of work in progress unless agreed otherwise.'],
    },
    {
      h: 'Liability',
      p: ['We take care over the work we deliver, but we cannot guarantee specific business results such as traffic, bookings or sales. Our responsibilities for a project are set out in its agreement.'],
    },
    {
      h: 'Changes and governing law',
      p: ['We may update these terms and will change the date above when we do. Governing law and jurisdiction are set out in the project agreement.'],
    },
  ] as LegalSection[],
};
