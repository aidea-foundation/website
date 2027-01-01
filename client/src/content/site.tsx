// Facts about the Foundation used on more than one page.

// Figures supplied by the Foundation (Daniel, Dec 2026). Update them only with
// numbers the Foundation can stand behind.
export const figures = [
  { label: "Students reached", value: "5,000+" },
  { label: "Programs", value: "10+" },
  { label: "Community partners", value: "40+" },
];

// Examples of what a gift can pay for, from Daniel (Dec 31 2026). Worded as
// "can" examples, not promises. Keep them in line with real costs; change them
// only with figures the Foundation gives.
export const giftExamples = [
  { amount: 25, text: "can buy paintbrushes for a young artist" },
  { amount: 50, text: "can frame a student's artwork for a show" },
  { amount: 100, text: "can pay for a STEAM class" },
];

export const contactDetails = [
  {
    label: "Email",
    value: (
      <a href="mailto:connect@aideafoundation.org" className="hover:text-primary hover:underline">
        connect@aideafoundation.org
      </a>
    ),
  },
  {
    label: "Telephone",
    value: (
      <a href="tel:+18588332993" className="hover:text-primary hover:underline">
        858-833-2993
      </a>
    ),
  },
  {
    label: "Address",
    value: (
      <>
        5965 Village Way, Suite 204
        <br />
        San Diego, CA 92130
      </>
    ),
  },
];
