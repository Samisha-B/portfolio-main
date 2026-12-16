// EDIT THE POSTS HERE. The CTA feed renders these cards, split between the two columns by alternating items
// (items 1, 3, 5, 7, 9 go to column 1; items 2, 4, 6, 8, 10 to column 2). Keep at least 5 per column so the loop never shows empty space.
//
// Fields:
//   handle, name, category  text shown on the card
//   url        link for the "View" button (leave '' to point at /work)
//   avatar     small round picture; '' shows a coloured circle with the first letter
//   image      ONE finished, flattened picture (blurred photo + framed screenshot). If set, it is shown on its own
//   bg + screenshot   optional two-layer mode: bg fills the card (darkened), screenshot sits centred at 55% width with a thin light outline
//   ratio      '1/1' or '4/5' (set on about every third card so the columns have varied heights)
//
// PUT IMAGE PATHS HERE, for example: image: '/images/posts/bloom-studio.jpg'  (files go in /public/images/posts/).
// While image, bg and screenshot are all empty, a purple-pink placeholder with a mock browser window is shown.
//
// NOTE: the names below are placeholders supplied for the layout. Before launch, every card must be a real project you have permission to show,
// or a project clearly labelled as a concept.
export type ProjectPost = {
  handle: string;
  name: string;
  category: string;
  url: string;
  avatar: string;
  image: string;
  bg: string;
  screenshot: string;
  ratio: '1/1' | '4/5';
};

const blank = { url: '', avatar: '', image: '', bg: '', screenshot: '' };

export const projectPosts: ProjectPost[] = [
  { handle: 'bloomstudio', name: 'Bloom Studio', category: 'Fashion Website', ratio: '1/1', ...blank },
  { handle: 'visiontowardspeace', name: 'Vision Towards Peace', category: 'Wellness Website', ratio: '4/5', ...blank },
  { handle: 'scrubdesthetics', name: 'Scrubd Esthetics', category: 'Beauty Website', ratio: '1/1', ...blank },
  { handle: 'rootedhairstudio', name: 'Rooted Hair Studio', category: 'Beauty Website', ratio: '1/1', ...blank },
  { handle: 'urbanbrewco', name: 'Urban Brew Co', category: 'Cafe Website', ratio: '4/5', ...blank },
  { handle: 'nestinteriors', name: 'Nest Interiors', category: 'Portfolio Website', ratio: '1/1', ...blank },
  { handle: 'fitwithnina', name: 'Fit With Nina', category: 'Fitness Website', ratio: '1/1', ...blank },
  { handle: 'craftandco', name: 'Craft & Co', category: 'Storefront', ratio: '4/5', ...blank },
  { handle: 'kapoorstudio', name: 'Kapoor Studio', category: 'Brand Identity', ratio: '1/1', ...blank },
  { handle: 'laun.ch', name: 'Laun.ch', category: 'Product Landing Page', ratio: '1/1', ...blank },
];
