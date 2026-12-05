// Site photographs.
//
// Put the clinic's own photos in /public/images and set the path here,
// e.g. doctor: "/images/dr-anushri.jpg". While a value is empty, the
// site shows a clean sky-blue panel with an icon in that slot instead.
//
// Recommended shots (landscape unless noted):
//   doctor      – portrait of Dr. Anushri Mukhopadhyay in the clinic (portrait 4:5)
//   consult     – Dr. Mukhopadhyay talking with a patient at the desk (portrait 4:5)
//   endoscopy   – nasal / throat endoscopy set-up or examination
//   clinic      – clinic entrance or reception at Expat Vida, Kadamba Plateau
//   ear/nose/throat/child/vertigo/holistic – optional, one per service group

export const images = {
  doctor: "",
  consult: "",
  endoscopy: "",
  clinic: "",
  ear: "",
  nose: "",
  throat: "",
  child: "",
  vertigo: "",
  holistic: "",
} as const;

export type ImageSlot = keyof typeof images;
