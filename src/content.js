// Single place to edit real content.

// Enquiry form -> Google Form. Fill these in after running scripts/create-google-form.gs
// (it prints this exact object). Until formId is set, the form only works in `npm run dev`
// (it logs the payload instead of sending) and shows an error on the live site.
export const ENQUIRY = {
  formId: '1FAIpQLScT5yzry8ImVCFi2hNVtCEFXYbvsfBU96m9brSkIPksQ8gpmw', // the long id in https://docs.google.com/forms/d/e/<formId>/viewform
  fields: {
    name: 'entry.1727090122',
    phone: 'entry.1625363084',
    email: 'entry.95299968',
    company: 'entry.1521787653',
    website: 'entry.866662747',
    help: 'entry.1449309471',
    timeline: 'entry.1073104972',
    source: 'entry.1567667618',
  }, // each value looks like 'entry.123456789'
  fallbackEmail: '', // optional: shown only if sending fails
  // Fixed values for any required Google Form question the site does not ask (none right now).
  // Without a value Google silently rejects the whole submission. Keys are names from `fields`,
  // e.g. constants: { offering: 'Not asked' } once `fields.offering` exists.
  constants: {},
};

// Option labels must match the Google Form exactly (the Apps Script uses the same list).
export const OPTIONS = {
  timeline: ['As soon as possible', 'Within 1 to 3 months', 'Just exploring'],
};

// Current clients. GoMakeOvers copy comes from the portfolio deck (business case study report); the other two from the
// "Our current ongoing clients" slide. Logos are in public/clients/ (tile = panel colour, fit = cover or contain).
// Do not add results or numbers until the owner confirms which to show.
export const CLIENTS = [
  {
    id: 'gomakeovers', name: 'GoMakeOvers', logo: 'gomakeovers.jpg?v=2', logoAlt: 'GoMakeOvers logo', tile: '#000000', fit: 'cover',
    about: 'Kolkata salon brand with 10 branches. We revamped its branding, built a consistent social presence and grew awareness through content, influencers and Meta ads.',
    services: ['Branding and Identity', 'Content Creation', 'Social Media Management', 'Influencer Marketing', 'Meta Ads'],
  },
  {
    id: 'suncolor-salon', name: 'SunColor Salon', logo: 'suncolour.jpg?v=2', logoAlt: 'SunColor Salon unisex beauty salon logo', tile: '#151517', fit: 'contain',
    about: 'Salon and beauty brand focused on building its digital presence and showcasing its services.',
    services: ['Profile Handling', 'Content Creation', 'Shoots', 'Influencer Marketing', 'Digital Marketing', 'Business Management'],
  },
  {
    id: 'legal-bruz', name: 'Legal Bruz India & UK', logo: 'legal-bruz.jpg?v=2', logoAlt: 'Legal Bruz logo', tile: '#fefefe', fit: 'contain',
    about: 'Legal services brand catering to trademark registration and intellectual property solutions across India and the UK.',
    services: ['Profile Handling', 'Content Creation', 'Shoots', 'Digital Marketing', 'Ads'],
  },
  {
    id: 'pgp-learning', name: 'PGP Learning', logo: 'pgp.jpg?v=2', logoAlt: 'PGP Academy logo', tile: '#fdfdfd', fit: 'contain',
    about: 'Learning and education brand promoting courses through digital campaigns and course enrolments.',
    services: ['Performance Marketing', 'Course Ads', 'Campaign Marketing', 'Offline Marketing Campaign'],
  },
];

// The "More" card at the end of the Work track downloads this file.
export const PORTFOLIO = { href: 'downloads/Humor_Labs_Portfolio.pdf', sizeLabel: '22 MB PDF', filename: 'Humor_Labs_Portfolio.pdf' };

export const STATUE_LINES = [
  'Ow. Marble has feelings too.',
  'Yes, the sunglasses are indoors. Yes, it is intentional.',
  'Two thousand years of art history and this is how we meet.',
  'Attention earned. Now let\'s talk conversion.',
  'He sees you. He is not blinking. (He is, occasionally.)',
  'Serious about growth. Never boring.',
];
