// Recent photos shown in the "Recent Photos" strip on the home page.
//
// To add one: put the image in client/public/images/recent/ (around 1200px on
// its longest side, JPG), then add an entry at the TOP of this list so the
// newest shows first. The strip shows the first eight.
//
// Only use photos the Foundation took or has permission to use. Don't name
// children in captions without their family's permission, and don't show a
// child's face unless the family has agreed to it.

export interface RecentPhoto {
  /** Path under client/public. */
  image: string;
  /** Describes the photo for screen readers. */
  alt: string;
  /** Short caption shown under the photo. */
  caption: string;
  /** When it was taken, as you'd like it shown, e.g. "December 2026". Optional. */
  date?: string;
}

export const recentPhotos: RecentPhoto[] = [
  {
    image: "/images/student-work/visitor-at-show.jpg",
    alt: "A visitor studying rows of framed student drawings and paintings at an art show",
    caption: "A visitor takes in the student gallery wall",
  },
  {
    image: "/images/student-work/gallery-wall.jpg",
    alt: "Student paintings of animals, food and cities hung beneath a painted mural",
    caption: "Student paintings at our art show",
  },
];
