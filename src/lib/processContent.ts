// Our Process copy. Edit text here; the component only renders it.
// Stage 01 is the section introduction; stages 02-08 follow the reference image.

export type ProcessGroup = { label: string; text: string };
export type ProcessStage = {
  n: string;
  label: string;
  title: string;
  items?: string[];
  groups?: ProcessGroup[];
  deliverable?: string;
};

export const processIntro = {
  n: '01',
  eyebrow: '01 / 08 — Our process',
  heading: 'Our process',
  lines: ['From discovery to delivery.', 'A look inside how we work.'],
};

export const processStages: ProcessStage[] = [
  {
    n: '02',
    label: 'Discovery',
    title: 'First, we get the brief.',
    items: ['Business goals', 'Target audience', 'Brand positioning', 'Project requirements', 'KPIs & expectations'],
    deliverable: 'Discovery Brief',
  },
  {
    n: '03',
    label: 'Audit',
    title: 'We find the gaps.',
    items: ['Brand & competitor audit', 'Meta Ads account audit', 'Website & UX audit', 'SEO & search visibility audit', 'Workflow & automation audit'],
    deliverable: 'Audit Report',
  },
  {
    n: '04',
    label: 'Strategy',
    title: 'Think before we execute.',
    items: ['Brand strategy & positioning', 'Campaign strategy & media planning', 'UX architecture & CRO strategy', 'SEO · GEO · AEO roadmap', 'AI workflow mapping'],
    deliverable: 'Project Strategy Map',
  },
  {
    n: '05',
    label: 'Execution',
    title: 'Ideas into implementation.',
    groups: [
      { label: 'Brand Identity', text: 'Logo · Typography · Colour Systems · Brand Guidelines' },
      { label: 'Meta Ads', text: 'Creatives · Targeting · Campaign Setup · Pixel & Conversion Tracking' },
      { label: 'Websites', text: 'UI/UX · Development · SEO · CRO · Integrations' },
      { label: 'AI Automation', text: 'AI Agents · Workflow Automation · API Integrations · Lead Management' },
    ],
    deliverable: 'Project Build',
  },
  {
    n: '06',
    label: 'QA & Launch',
    title: 'Test. Refine. Deploy.',
    items: ['Design & functionality checks', 'Responsive testing', 'Pixel & event verification', 'Technical SEO checks', 'Automation testing', 'Final approvals & deployment'],
    deliverable: 'Launch-Ready Project',
  },
  {
    n: '07',
    label: 'Performance',
    title: 'Track what matters.',
    groups: [
      { label: 'Meta Ads', text: 'CTR · CPC · CPA · ROAS' },
      { label: 'Websites', text: 'CRO · Conversion Rate · Engagement' },
      { label: 'Search', text: 'SEO · GEO · AEO · Organic Visibility' },
      { label: 'Automation', text: 'Efficiency · Response Time · Time Saved' },
    ],
    deliverable: 'Performance Review',
  },
  {
    n: '08',
    label: 'Studio Care',
    title: 'Built to keep improving.',
    items: ['Campaign Optimisation', 'Website Updates', 'SEO & Search Optimisation', 'Conversion Improvements', 'Automation Enhancements'],
  },
];

export const processClosing = {
  heading: "Let's build your next move.",
  text: 'DM us "Let\'s talk"',
  cta: { label: "Let's talk", href: '/contact' },
};
