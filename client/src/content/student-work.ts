// Student artwork shown in the Student Spotlight (home page) and on the
// Autism Art Show event page (/events/autism-art-show).
//
// Photos supplied by the Foundation (Daniel, Dec 2026), each straightened and
// cropped to just the artwork. To add a piece: put a straight-on JPG (around
// 1600px on its longest side) in client/public/images/student-work/ and add an
// entry below. Order here is the order on the event page.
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
// sorts out permission to publish them. The home spotlight and the event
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
