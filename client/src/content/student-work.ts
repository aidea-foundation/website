// Student artwork shown in the Student Spotlight (home page) and on the
// Art Show page.
//
// Photos supplied by the Foundation (Daniel, Dec 2026), each straightened and
// cropped to just the artwork. To add a piece: put a straight-on JPG (around
// 1600px on its longest side) in client/public/images/student-work/ and add an
// entry below. Order here is the order on the Art Show page.
//
// Only add a piece once the Foundation has permission to publish it.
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

// Empty for now: the Foundation took the artwork photos down (Dec 2026) while it
// sorts out permission to publish them. The home spotlight and the Art Show
// page hide their artwork while this list is empty. The removed photos and
// their descriptions are in git history (commit before "Take the student
// artwork off the site").
export const artworks: Artwork[] = [];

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
