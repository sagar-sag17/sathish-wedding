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
    { src: "photos/1.jpg", caption: "Where our story begins" },
    { src: "photos/2.jpg", caption: "In every moment, I choose you" },
    { src: "photos/3.jpg", caption: "Two families, one celebration" },
    { src: "photos/4.jpg", caption: "Forever starts here" },
    { src: "photos/5.jpg", caption: "Together, always" }
  ],

  // Dress code for GUESTS.
  // Each celebration has a Women and a Men rack. A rack has a "tip", four "colours" and three outfits per colour
  // (photos/dress/<who>-<colour no.>-<outfit no.>.jpg: 01-04 for the Reception, 001-004 for the Marriage).
  // "swatch" is an optional small fabric photo shown instead of a flat colour.
  // "sides": what each side's guests are told, and which rack ("women" / "men") opens when that side is picked.
  dressCode: {
    sides: {
      bride: { label: "Bride’s side", who: "women", note: "Four colours chosen to complement the bride’s traditional red Koora saree." },
      groom: { label: "Groom’s side", who: "men", note: "Four colours chosen to complement the groom’s off-white pattu veshti & shirt." }
    },
    reception: {
      women: {
        tip: "Silk sarees, anarkalis or lehengas.",
        outfits: ["Silk Saree", "Anarkali Set", "Lehenga"],
        colours: [
          { name: "Forest Green", hex: "#1a5a38", swatch: "photos/swatches/bride-3.jpg", id: "01", note: "Regal & Classic | A magnificent jewel-tone contrast that pairs beautifully with the traditional red and gold." },
          { name: "Pastel Peach", hex: "#f3a58a", swatch: "photos/swatches/bride-4.jpg", id: "02", note: "Soft & Modern | A gentle, romantic shade that keeps the bridal party looking fresh, elegant and perfectly cohesive." },
          { name: "Mustard Yellow", hex: "#e0a820", swatch: "photos/swatches/bride-2.jpg", id: "03", note: "Warm & Auspicious | A festive classic that brings traditional warmth, energy and joy to the wedding party." },
          { name: "Off-White & Gold", hex: "#efe5cd", swatch: "photos/swatches/bride-1.jpg", id: "04", note: "Graceful & Traditional | Rich cream or ivory with gold zari that lets the bride’s red saree be the ultimate star of the day." }
        ]
      },
      men: {
        tip: "A shirt with a veshti or cream trousers, or a kurta.",
        outfits: ["Shirt & Veshti", "Shirt & Trousers", "Kurta Set"],
        colours: [
          { name: "Deep Maroon", hex: "#8a1424", swatch: "photos/swatches/groom-4.jpg", id: "01", note: "Classic & Regal | A time-honoured wedding colour that creates a striking, celebratory contrast." },
          { name: "Golden Yellow", hex: "#e0a21f", swatch: "photos/swatches/groom-3.jpg", id: "02", note: "Bright & Traditional | Matches the golden zari borders of the groom’s attire, perfect for daytime." },
          { name: "Royal Blue", hex: "#1f2f6e", swatch: "photos/swatches/groom-2.jpg", id: "03", note: "Bold & Majestic | A regal, high-contrast hue that adds vibrant celebratory energy." },
          { name: "Forest Green", hex: "#17623a", swatch: "photos/swatches/groom-1.jpg", id: "04", note: "Rich & Auspicious | A deep, festive hue that pairs naturally with off-white and gold zari." }
        ]
      }
    },
    marriage: {
      women: {
        tip: "Lehengas, silk sarees or embroidered gowns.",
        outfits: ["Lehenga", "Silk Saree", "Gown"],
        colours: [
          { name: "Champagne Gold", hex: "#c9a977", swatch: "photos/swatches/women-marriage-1.jpg", id: "001", note: "Elegant & Radiant | A soft metallic gold that glows in the morning light and flatters every complexion." },
          { name: "Wine Maroon", hex: "#6d1a2e", swatch: "photos/swatches/women-marriage-2.jpg", id: "002", note: "Rich & Royal | A deep, timeless wedding shade that looks stunning with gold zari." },
          { name: "Lavender", hex: "#b79fd0", swatch: "photos/swatches/women-marriage-3.jpg", id: "003", note: "Soft & Dreamy | A gentle pastel that feels fresh, graceful and festive." },
          { name: "Coral", hex: "#e8664f", swatch: "photos/swatches/women-marriage-4.jpg", id: "004", note: "Warm & Joyful | A glowing, sunrise-inspired shade that brings happy energy to the celebration." }
        ]
      },
      men: {
        tip: "A blazer, a smart shirt and trousers, or a kurta set.",
        outfits: ["Blazer & Trousers", "Shirt & Trousers", "Kurta Set"],
        colours: [
          { name: "Sage Green", hex: "#9db39a", swatch: "photos/swatches/men-marriage-1.jpg", id: "001", note: "Calm & Fresh | A soft, earthy green that looks sharp and relaxed in the morning." },
          { name: "Cream", hex: "#f2e9d8", swatch: "photos/swatches/men-marriage-2.jpg", id: "002", note: "Classic & Clean | A timeless neutral that suits the traditional ceremony." },
          { name: "Dusty Peach", hex: "#efb4a6", swatch: "photos/swatches/men-marriage-3.jpg", id: "003", note: "Soft & Modern | A warm, gentle tone that stands out without being loud." },
          { name: "Bottle Green", hex: "#1b5444", swatch: "photos/swatches/men-marriage-4.jpg", id: "004", note: "Deep & Distinguished | A rich jewel tone that pairs well with cream and gold." }
        ]
      }
    }
  }
};
