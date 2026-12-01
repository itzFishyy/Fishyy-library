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
    'Write-ups will be published later!',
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
    'This site is under construction!',

  /**
   * The brief introduction of yourself (the tag on the fishing hook in the
   * design). Keep it short: the About page holds the details.
   *
   * Your picture in the tag is not set here: put a file named "profile"
   * (profile.png, profile.jpg...) in the src/assets folder.
   */
  me: {
    /** Its first line. */
    greeting: "Hey, It's me, It's Fishity",
    /** A few short lines, one paragraph each. */
    lines: ["I'm Fishyy. I play CTFs and keep my write-ups in this library."],
    /** The link to the About page under it. Empty = hidden. */
    more: 'About me',
  },
};

/** The "????" page. */
export const wip = {
  /** The big line. */
  heading: 'No one is here but us, fishes!',
  /** Optional lines under it, one paragraph each, e.g. ['First line.', 'Second line.']. */
  lines: [] as string[],
  /** The name shown next to the progress bar. */
  label: '????.1',
  /** How full the progress bar is, from 0 to 100. */
  progress: 30,
};

/** What the Writeups page shows on its right side before a write-up is picked. */
export const writeupsPage = {
  heading: 'Write-ups',
  intro: 'Pick a write-up from the folders, or start with one of the newest.',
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
