// Your friends, shown as a list on the About page, in the order written here.
//
// To add someone, copy one of the example lines below into the list
// (without the leading "//") and change the details:
//
//   { name: 'Alice', avatar: 'alice.png', note: 'Solves web faster than I can read it', url: 'https://alice.example.com' },
//   { name: 'Bob', avatar: 'https://github.com/bob.png', note: 'Heap wizard' },
//   { name: 'Carol' },
//
// - name:   what to call them (required)
// - avatar: their profile picture (optional). Either the name of a picture
//           you saved in the folder src/assets/friends, or a web address of
//           a picture that is already online. Square pictures look best.
//           Without one, a circle with the first letter of their name shows.
// - note:   a short line shown under their name (optional)
// - url:    link to their library, blog or profile (optional). With one,
//           their whole card can be clicked: picture, name and note.
//
// While the list is empty, the section shows "Have none yet :(".

export interface Friend {
  name: string;
  avatar?: string;
  note?: string;
  url?: string;
}

export const friends: Friend[] = [
];

// Friends you are only trying out: a file named friends.local.ts next to this
// one, with its own list. That file stays on this computer (it is never sent
// to GitHub), so those friends show in the local preview and not on the live
// site. To publish one, move their line from that file into the list above.
const tryouts = import.meta.glob<{ default: Friend[] }>('./friends.local.ts', { eager: true });
friends.push(...Object.values(tryouts).flatMap((file) => file.default));
