// Student artwork shown in the Student Spotlight (home page) and on the
// Art Show page.
//
// Photos supplied by the Foundation (Daniel, Dec 2026), each straightened and
// cropped to just the artwork. To add a piece: put a straight-on JPG (around
// 1600px on its longest side) in client/public/images/student-work/ and add an
// entry below. Order here is the order on the Art Show page.
//
// Every placard reads "Student artwork". The Foundation asked for no names,
// ages or titles, so don't add them.

export interface Artwork {
  /** Short id, also the image's file name. */
  id: string;
  /** Path under client/public. */
  image: string;
  /** Describes the image for screen readers. */
  alt: string;
}

const piece = (id: string, alt: string): Artwork => ({
  id,
  image: `/images/student-work/${id}.jpg`,
  alt,
});

export const artworks: Artwork[] = [
  piece("giraffes", "Two giraffes in bold patches of colour against an orange sky and green hills"),
  piece("colourful-tiger", "A tiger's face painted in bright striped strokes on a red canvas"),
  piece("balloon-house", "A green house carried into a pink sky by a bunch of raised, glossy balloons"),
  piece("rainbow-dog", "A dachshund outlined in neon colours against a red background"),
  piece("portrait-in-oils", "An oil portrait of a young person with short hair and round glasses"),
  piece("winter-village", "A snowy village street with decorated houses, a church spire and a snowman"),
  piece("rainbow-bear", "A bear's face made of rainbow colours over diagonal coloured stripes"),
  piece("nefertiti", "A charcoal drawing of the bust of Nefertiti"),
  piece("desert-saguaro", "A painting of saguaro cacti in front of pink desert mountains"),
  piece("patterned-collage", "A collage of patterned papers around a portrait of a woman in a golden gown"),
  piece("charcoal-tiger", "A charcoal drawing of a tiger's face"),
  piece("city-of-domes", "A colourful painting of tall buildings and blue domes against a pastel sky"),
  piece("two-figures", "A loose oil painting of two young women reading together"),
  piece("coloured-pencil-portrait", "A coloured-pencil drawing of a girl with purple hair and a headband"),
  piece("red-jacket-portrait", "A coloured-pencil portrait of a smiling singer in a red jacket"),
  piece("elf-portrait", "A digital-style illustration of an elf holding a glowing red gem"),
  piece("charcoal-portrait", "A charcoal portrait of a girl in glasses, hand raised to her chin"),
];

/** Look a piece up by id, for pages that hand-pick a few. */
export const artwork = (id: string): Artwork => {
  const a = artworks.find((x) => x.id === id);
  if (!a) throw new Error(`No artwork with id "${id}"`);
  return a;
};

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
