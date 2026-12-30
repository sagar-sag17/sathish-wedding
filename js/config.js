/* ------------------------------------------------------------------
   Everything you are likely to change lives in this file.
   Empty strings are simply hidden on the page.
------------------------------------------------------------------- */
window.WEDDING = {
  // Family details appear under the names in the "Our Families" section. Leave "" to hide a line.
  groom: { name: "Sathish", parents: "", place: "" },   // parents e.g. "Mr. ___ & Mrs. ___", place e.g. "Erode"
  bride: { name: "Keerthana", parents: "", place: "" }, // shown after "Son of" / "Daughter of"

  // Words shown on the welcome scene that appears when the door opens (no names yet).
  welcome: {
    blessing: "With the grace of the Almighty",
    quote: "Two lamps, one flame: a promise made beneath the blessings of those we love.",
    invite: "With joy in our hearts, we invite you to bless the beginning of our new journey together."
  },

  // Times are Indian Standard Time (+05:30), so countdowns are right for guests anywhere.
  events: [
    {
      id: "reception",
      title: "Reception",
      start: "2027-01-27T18:30:00+05:30",
      end: "2027-01-27T22:00:00+05:30", // used for "Add to calendar" and the countdown
      timeLabel: "6:30 PM onwards",
      venue: "T.P.R. Thirumana Nilayam", // add the full address on the line below if you like
      address: "",
      mapUrl: "https://maps.app.goo.gl/9sdzby1VyrL275DRA" // opens from the "Get location" button
    },
    {
      id: "marriage",
      title: "Marriage",
      start: "2027-01-28T04:30:00+05:30",
      end: "2027-01-28T06:00:00+05:30",
      timeLabel: "4:30 AM – 6:00 AM",
      venue: "T.P.R. Thirumana Nilayam",
      address: "",
      mapUrl: "https://maps.app.goo.gl/9sdzby1VyrL275DRA"
    }
  ],

  // Put your pictures in the photos/ folder using these names (or change the paths).
  photos: [
    { src: "photos/1.jpg", caption: "The day we said yes to forever" },
    { src: "photos/2.jpg", caption: "A smile that says it all" },
    { src: "photos/3.jpg", caption: "With folded hands and a full heart" },
    { src: "photos/4.jpg", caption: "Side by side, always" },
    { src: "photos/5.jpg", caption: "Wrapped in love and blessings" },
    { src: "photos/6.jpg", caption: "Two families, one celebration" }
  ],

  // Dress code for GUESTS.
  // Each celebration has a Women and a Men rack, with a "tip" and four "colours".
  // Each colour has a tagline, the names of the three outfits in its picture (left to right), and a "Recommended" mood and note.
  // Pictures go by position, e.g. the 2nd Reception colour for women uses
  // photos/dress/reception-women-2.jpg (outfits) and photos/swatches/reception-women-2.jpg (fabric).
  // "sides": what each side's guests are told, and which rack ("women" / "men") opens when that side is picked.
  dressCode: {
    sides: {
      bride: { label: "Bride’s side", who: "women", note: "Four colours chosen to complement the bride’s traditional red Koora saree." },
      groom: { label: "Groom’s side", who: "men", note: "Four colours chosen to complement the groom’s off-white pattu veshti & shirt." }
    },
    reception: {
      women: {
        tip: "Silk sarees, lehengas or anarkali suits in bright, festive colours.",
        colours: [
          { name: "Turquoise Aqua", hex: "#1fa3ad", tagline: "Vibrant Festive Refresh", outfits: ["Silk Saree", "Lehenga", "Anarkali / Salwar Suit"],
            mood: "Fresh & Vibrant", note: "A cool, lively pop of colour under the evening lights" },
          { name: "Rani Pink", hex: "#d41a69", tagline: "Joyful Traditional Festive", outfits: ["Silk Saree", "Lehenga", "Anarkali / Salwar Suit"],
            mood: "Festive & Celebratory", note: "Made for photos, music and a joyful evening" },
          { name: "Sunshine Yellow", hex: "#efb51c", tagline: "Cheerful Festive Warmth", outfits: ["Silk Saree", "Lehenga", "Anarkali / Salwar Suit"],
            mood: "Radiant & Sunny", note: "Brings a happy golden glow to the reception" },
          { name: "Mehndi Green", hex: "#69791f", tagline: "Traditional Auspicious Harmony", outfits: ["Silk Saree", "Lehenga", "Anarkali / Salwar Suit"],
            mood: "Traditional & Elegant", note: "A graceful evening choice with gold jewellery" }
        ]
      },
      men: {
        tip: "A Nehru jacket or bandhgala, a formal shirt, or a kurta set.",
        colours: [
          { name: "Royal Blue", hex: "#1c3a94", tagline: "Bold & Celebratory", outfits: ["Nehru Jacket", "Formal Shirt", "Kurta Set"],
            mood: "Rich & Regal", note: "Perfect for an evening reception" },
          { name: "Forest Green", hex: "#14522f", tagline: "Traditional & Auspicious", outfits: ["Bandhgala", "Formal Shirt", "Kurta Set"],
            mood: "Deep & Festive", note: "Pairs beautifully with ivory and cream" },
          { name: "Golden Mustard", hex: "#d99a1e", tagline: "Bright Festive Glow", outfits: ["Nehru Jacket", "Formal Shirt", "Kurta Set"],
            mood: "Warm & Radiant", note: "Shines under the evening lights" },
          { name: "Deep Maroon", hex: "#6a1529", tagline: "Classic Royal Elegance", outfits: ["Bandhgala", "Formal Shirt", "Kurta Set"],
            mood: "Regal & Timeless", note: "A classic for the reception" }
        ]
      }
    },
    marriage: {
      women: {
        tip: "Silk sarees, lehengas or anarkali suits in soft and jewel tones.",
        colours: [
          { name: "Peach Coral", hex: "#f07a68", tagline: "Warm Festive Contrast", outfits: ["Silk Saree", "Lehenga", "Anarkali / Salwar Suit"],
            mood: "Warm & Joyful", note: "Best for the early-morning muhurtham" },
          { name: "Champagne Gold", hex: "#c9ad78", tagline: "Luminous & Elegant", outfits: ["Silk Saree", "Lehenga", "Anarkali / Salwar Suit"],
            mood: "Timeless Grace", note: "Glows softly in the light of the lamps" },
          { name: "Wine Maroon", hex: "#6b1029", tagline: "Deep Jewel Contrast", outfits: ["Silk Saree", "Lehenga", "Anarkali / Kalidar Suit"],
            mood: "Bold & Royal", note: "Stunning with gold zari and temple jewellery" },
          { name: "Pastel Lavender", hex: "#b797d1", tagline: "Dreamy Cool Harmony", outfits: ["Silk Saree", "Lehenga", "Anarkali / Salwar Suit"],
            mood: "Dreamy Pastel", note: "Fresh and gentle for a sunrise ceremony" }
        ]
      },
      men: {
        tip: "A blazer, Nehru jacket or bandhgala, a formal shirt, or a kurta set.",
        colours: [
          { name: "Emerald Green", hex: "#0c5a40", tagline: "Rich Traditional Contrast", outfits: ["Nehru Jacket", "Formal Shirt", "Kurta Set"],
            mood: "Rich & Festive", note: "A deep, auspicious shade for the muhurtham" },
          { name: "Sage Green", hex: "#9fb597", tagline: "Harmonious Tone-on-Tone", outfits: ["Blazer", "Formal Shirt", "Kurta Set"],
            mood: "Soft Harmony", note: "Calm and fresh for the early morning" },
          { name: "Ivory & Champagne", hex: "#e6d6ba", tagline: "Classic Luminous Neutrals", outfits: ["Bandhgala", "Formal Shirt", "Kurta Set"],
            mood: "Elegant & Bright", note: "Perfect for the traditional ceremony" },
          { name: "Blush Peach", hex: "#efa199", tagline: "Fresh Festive Pastel", outfits: ["Blazer", "Formal Shirt", "Kurta Set"],
            mood: "Romantic Pastel", note: "A warm, gentle tone for a sunrise wedding" }
        ]
      }
    }
  }
};
