/* ------------------------------------------------------------------
   Everything you are likely to change lives in this file.
   Empty strings are simply hidden on the page.
------------------------------------------------------------------- */
window.WEDDING = {
  bride: { name: "Keerthana", parents: "" }, // e.g. "Daughter of Mr. ___ & Mrs. ___"
  groom: { name: "Sathish", parents: "" },   // e.g. "Son of Mr. ___ & Mrs. ___"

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

  // Dress code for GUESTS. Colours are suggestions: change names / hex values freely.
  dressCode: {
    // "looks" are the outfit photos guests can choose from: [name, photo path].
    // After changing a photo or a colour, run tools/recolour.py so the photos match the swatches.
    bride: {
      label: "Bride’s side",
      reception: {
        theme: "Pastel Evening",
        women: {
          looks: [
            ["Gown", "photos/outfits/gown-champagne.jpg"],
            ["Lehenga", "photos/outfits/lehenga-blush.jpg"],
            ["Saree", "photos/outfits/saree-pastel.jpg"]
          ],
          colours: [["Blush Pink", "#e8a0ac"], ["Lavender", "#b29ccf"], ["Powder Blue", "#9dbbd8"], ["Sage", "#a5bb98"], ["Peach", "#f0b291"]],
          tip: "Gowns, lehengas or designer sarees in soft pastels."
        },
        men: {
          looks: [
            ["Suit / Blazer", "photos/outfits/suit-grey.jpg"],
            ["Shirt & Trousers", "photos/outfits/shirt-blue.jpg"],
            ["Kurta", "photos/outfits/kurta-lavender.jpg"]
          ],
          colours: [["Dove Grey", "#8f929c"], ["Mauve", "#8e6477"], ["Steel Blue", "#51708f"], ["Olive", "#6d7456"], ["Beige", "#bfa482"]],
          tip: "Suits, shirts or kurtas in muted tones."
        }
      },
      marriage: {
        theme: "Silk & Tradition",
        women: {
          looks: [
            ["Saree", "photos/outfits/saree-pink.jpg"],
            ["Salwar Suit", "photos/outfits/salwar-red.jpg"],
            ["Lehenga", "photos/outfits/lehenga-festive.jpg"]
          ],
          colours: [["Rani Pink", "#c2185b"], ["Mango Yellow", "#e9a416"], ["Parrot Green", "#4f9a3c"], ["Coral", "#e0614f"], ["Purple", "#7b3f8c"]],
          tip: "Silk sarees, salwar suits or lehengas in bright, festive colours."
        },
        men: {
          looks: [
            ["Veshti & Shirt", "photos/outfits/veshti-ivory.jpg"],
            ["Kurta", "photos/outfits/kurta-white.jpg"],
            ["Shirt & Trousers", "photos/outfits/shirt-ivory.jpg"]
          ],
          colours: [["Ivory", "#f3ead2"], ["Rose", "#d98293"], ["Gold", "#d3a53f"], ["Leaf Green", "#7c9d58"], ["Sky", "#8fb8d6"]],
          tip: "Veshti with a shirt, a kurta, or smart formals."
        }
      }
    },
    groom: {
      label: "Groom’s side",
      reception: {
        theme: "Royal Evening",
        women: {
          looks: [
            ["Gown", "photos/outfits/gown-blue.jpg"],
            ["Lehenga", "photos/outfits/lehenga-emerald.jpg"],
            ["Saree", "photos/outfits/saree-purple.jpg"]
          ],
          colours: [["Wine", "#7d2240"], ["Emerald", "#14705c"], ["Royal Blue", "#2c4a9a"], ["Plum", "#5e2d6b"], ["Teal", "#17747f"]],
          tip: "Gowns, lehengas or sarees in rich jewel tones."
        },
        men: {
          looks: [
            ["Suit / Blazer", "photos/outfits/suit-navy.jpg"],
            ["Shirt & Trousers", "photos/outfits/shirt-purple.jpg"],
            ["Kurta", "photos/outfits/kurta-blue.jpg"]
          ],
          colours: [["Navy", "#1f2d52"], ["Charcoal", "#383a42"], ["Wine", "#5f1c30"], ["Bottle Green", "#17463a"], ["Black", "#1b1a1d"]],
          tip: "Dark suits, shirts or kurtas in deep shades."
        }
      },
      marriage: {
        theme: "Temple Gold",
        women: {
          looks: [
            ["Saree", "photos/outfits/saree-green.jpg"],
            ["Salwar / Anarkali", "photos/outfits/salwar-green.jpg"],
            ["Lehenga", "photos/outfits/lehenga-navy.jpg"]
          ],
          colours: [["Maroon", "#8c1c2b"], ["Temple Green", "#1e6b45"], ["Peacock Blue", "#14618a"], ["Mustard", "#c98a12"], ["Magenta", "#a31e6e"]],
          tip: "Silk sarees, salwar suits or lehengas in deep temple colours."
        },
        men: {
          looks: [
            ["Veshti & Shirt", "photos/outfits/veshti-white.jpg"],
            ["Kurta", "photos/outfits/kurta-peacock.jpg"],
            ["Shirt & Trousers", "photos/outfits/shirt-purple.jpg"]
          ],
          colours: [["Cream", "#f1e6c8"], ["Maroon", "#842332"], ["Peacock Blue", "#1d6a8e"], ["Mustard", "#cf9a2c"], ["White", "#fbfaf6"]],
          tip: "Veshti with a silk shirt, a kurta, or smart formals."
        }
      }
    }
  }
};
