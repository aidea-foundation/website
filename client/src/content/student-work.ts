// Student artwork shown in the Student Spotlight (home page) and on the
// Student Work page.
//
// Every piece here hung at an art show the Foundation sponsored. The images
// were cropped from two phone photos of the gallery walls that the Foundation
// supplied (Dec 2026), so they are small: a straight-on photo of each piece,
// 1200px or larger, would make them much sharper.
//
// Rules, because this is a real charity's website and these are real children:
// - Only add `artist`, `age` or `quote` with the family's permission, and only
//   with what they actually said. Never make them up. First names only.
// - `title` is how the piece is described when we don't know its real title.
//   Replace it with the student's own title if the Foundation has it.

export interface Artwork {
  /** Path under client/public. */
  image: string;
  /** Short title shown on the placard, e.g. the student's own title. */
  title: string;
  /** Describes the image for screen readers. */
  alt: string;
  /** Student's first name, only with the family's permission. */
  artist?: string;
  /** Student's age, only with the family's permission. */
  age?: number;
  /** Something the student said about the piece, only with permission. */
  quote?: string;
}

export const artworks: Artwork[] = [
  {
    image: "/images/student-work/food.jpg",
    title: "Breakfast still life",
    alt: "A brightly coloured painting of a breakfast table with bread, a fried egg, an avocado and a teapot",
  },
  {
    image: "/images/student-work/tiger.jpg",
    title: "Leopard",
    alt: "A detailed painting of a leopard's face on a black background",
  },
  {
    image: "/images/student-work/city.jpg",
    title: "City of domes",
    alt: "A painting of tall pastel buildings and a blue dome against a sunset sky",
  },
  {
    image: "/images/student-work/cat.jpg",
    title: "Rainbow cat",
    alt: "A cat painted in bold strokes of red, yellow, blue and green",
  },
  {
    image: "/images/student-work/husky.jpg",
    title: "Husky in teal",
    alt: "A portrait of a husky painted in shades of teal",
  },
  {
    image: "/images/student-work/limes.jpg",
    title: "Limes on red",
    alt: "A still life of two limes and a cut lime slice on a deep red cloth",
  },
  {
    image: "/images/student-work/pink-dog.jpg",
    title: "Dog on pink",
    alt: "A dark portrait of a dog on a bright pink background",
  },
  {
    image: "/images/student-work/yellow-dog.jpg",
    title: "Dog on yellow",
    alt: "A drawing of a long-eared dog in dark lines on a yellow background",
  },
];

/** Photos of the gallery walls at the show the pieces came from. */
export const showPhotos = {
  wall: {
    image: "/images/student-work/gallery-wall.jpg",
    alt: "A gallery wall at a student art show, hung with paintings of animals, food and cities beneath a painted mural",
  },
  visitor: {
    image: "/images/student-work/visitor-at-show.jpg",
    alt: "A visitor studying rows of framed student drawings and paintings at an art show",
  },
};
