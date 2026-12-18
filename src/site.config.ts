// Everything about "who you are" lives in this one file.
// Change the text between the quotes and the whole site updates.

export const site = {
  /** Shown in the browser tab and the top-left corner. */
  title: "Fishyy's Library",
  /** Your name as it appears across the site. */
  author: 'Fishyy',
  /** Used by search engines and link previews. */
  description: "Fishyy's library of CTF challenge write-ups.",

  /** Paragraphs shown on the About page. Add, remove or rewrite freely. */
  about: [
    "Hi, I'm Fishyy.",
    'Hello there!',
  ],

  /**
   * Your links, shown on the homepage and the About page.
   * Remove the "//" in front of a line to turn it on, and add as many as you like.
   */
  links: [
    { label: 'GitHub', url: 'https://github.com/itzFishyy' },
    { label: 'Discord', url: 'https://discord.com/users/1028665098430054570' },
    // { label: 'CTFtime', url: 'https://ctftime.org/user/your-id' },
  ] as { label: string; url: string }[],
};

/**
 * The first screen of the homepage: the welcome on one side and a brief
 * introduction of yourself on the other.
 * To hide a piece, make it empty: '' for text, [] for a list.
 */
export const home = {
  /** The big heading, in two lines: the outlined line on top... */
  welcome: 'Welcome to',
  /** ...and the solid white line under it. */
  heading: "Fishyy's library",
  /** One or two sentences about the site, under the heading. Empty = hidden. */
  intro:
    'Some write-up is still under constructions!',

  /**
   * The brief introduction of yourself (the tag on the fishing hook in the
   * design). Keep it short: the About page holds the details.
   *
   * Your picture in the tag is not set here: put a file named "profile"
   * (profile.png, profile.jpg...) in the src/assets folder.
   */
  me: {
    /** Its first line. */
    greeting: "Fishyy",
    /** A few short lines, one paragraph each. */
    lines: ["Hey, It's me, it's Fishity."],
    /** Short facts under the lines: a label and its answer. Empty [] = hidden. */
    facts: [
      { label: 'Creature', value: 'Fish' },
      { label: 'Species', value: 'Web Exploitation Enthusiast' },
      { label: 'Habitat', value: 'HCM-UTE' },
    ],
    /** The link to the About page under it. Empty = hidden. */
    more: 'About me',
  },
};

/** The "????" page. */
export const wip = {
  /** The big line. */
  heading: 'No one is here but us, fishes!',
  /** Optional lines under it, one paragraph each, e.g. ['First line.', 'Second line.']. */
  lines: ["really, nothing is here...yet."] as string[],
  /** The name shown next to the progress bar. */
  label: '????.1',
  /** How full the progress bar is, from 0 to 100. */
  progress: 36,
};

/** What the Writeups page shows on its right side before a write-up is picked. */
export const writeupsPage = {
  heading: 'Write-ups',
  intro: 'Latest write-up:',
  /** How many of the newest write-ups are listed. */
  recentCount: 5,
};

/** The navigation bar. An item without `href` is shown but does nothing when clicked. */
export const nav: { label: string; href?: string }[] = [
  { label: 'Home', href: '/' },
  { label: 'Write-ups', href: '/writeups/' },
  { label: 'Archive', href: '/archive/' },
  { label: 'About', href: '/about/' },
  { label: '????', href: '/wip/' },
];

/** The list of write-ups on the homepage. */
export const homeList = {
  /** How many write-ups one page of the list shows. Page buttons appear under the list when there are more. */
  perPage: 5,
};
