/* =====================================================================
   CHHAVI & SAHIBDEEP · ANAND KARAJ INVITATION
   EDIT ONLY THIS FILE. Keep the "quotes" and the commas.
   ===================================================================== */
window.WEDDING = {

  /* ---- couple (first name shows first everywhere) ---- */
  groom: "Chhavi",                     /* first name shown (the bride) */
  bride: "Sahibdeep",                  /* second name shown (the groom) */
  envDate: "10 · 01 · 2027",   // date on the card inside the envelope
  envInvite: "You are cordially invited to the wedding of",
  monogram: "C & S",
  groomLabel: "Our loving daughter",
  groomParents: "Sdn. Inderbir\n&\nS. Arminder Singh Bedi",   // \n = new line
  brideLabel: "S/o",
  brideParents: "Sdn. Sushwinder\n&\nS. Jaspal Singh Kalsi",

  /* ---- opening ---- */
  gateEyebrow: "",
  gateText: "Tap to open the invitation",
  countFrom: 3,
  gateReveal: "",
  gateImage: "images/venue-entrance.jpg",

  /* ---- words ---- */
  heroEyebrow: "Together with their families",
  place: "Siddhartha Resort, Pakhowal Road, Ludhiana",
  blessing: "With the heavenly blessings of\nSdn. Nirmal Kaur Bedi & S. Harinder Singh Bedi",
  tagline: "",
  inviteLine: "Sdn. Inderbir & S. Arminder Singh Bedi solicit your gracious presence on the auspicious occasion of the wedding ceremony of their loving daughter",
  cardFooter: "Sunday, 10th January 2027\nSiddhartha Resort, Pakhowal Road, Ludhiana",
  compliments: "Bedi Family · Sodhi Family · Lamba Family",
  specialInvite: "Jaskirat Singh Bedi",

  /* extra links: a link containing "match" shows its own "Special invitation from" line */
  linkHosts: [
    { match: "aditi-rahul", from: "Aditi & Rahul" },
    { match: "kirti-varun", from: "Kirti & Varun" }
  ],

  /* ---- pictures ---- */
  heroImage: "images/gurudwara.jpg",
  heroFocus: "50% 55%",
  footerImage: "images/grace.jpg",
  couplePhoto: "",
  venueImage: "images/venue-entrance.jpg",
  venueFocus: "50% 45%",
  postcards: [],

  /* venue pictures – slide inside the Venue section */
  gallery: [
    { src: "images/venue-lawn.jpg",     cap: "Sunlit lawns" },
    { src: "images/venue-entrance.jpg", cap: "A warm welcome" },
    { src: "images/venue-night.jpg",    cap: "Evenings aglow" },
    { src: "images/venue-garden.jpg",   cap: "Blossoms & blue skies" }
  ],

  /* ---- date ---- */
  weddingDateTime: "2027-01-10T09:30:00+05:30",   /* Anand Karaj – the countdown counts to this */
  dateDay: "10", dateMonth: "JAN", dateYear: "2027",
  sealText: "Tap each card to reveal the date",
  dateNote: "Sunday · Anand Karaj at 9:30 in the morning",
  rememberReveal: false,

  /* ---- events ---- */
  eventsEyebrow: "Sunday · 10th January 2027",
  events: [
    { name: "The Sacred Union", title: "Anand Karaj",        date: "Sunday\n10 Jan 2027", time: "9:30 AM",  note: "Gurudwara Sri Guru Singh Sabha, Sarabha Nagar", image: "images/ev-anand.jpg",  focus: "50% 72%" },
    { name: "The Grand Welcome", title: "Reception of Baraat", date: "Sunday\n10 Jan 2027", time: "11:00 AM", note: "Dhol, flowers & warm hugs as we welcome the baraat",                       image: "images/ev-baraat.jpg", focus: "45% 50%" }
  ],

  /* ---- venue ---- */
  venueNote: "Sunlit lawns, blossoming bougainvillea and golden evenings — we would be honoured to celebrate with you.",
  venueCity: "",
  venueName: "Siddhartha Resort",
  venueAddress: "Pakhowal Road, Ludhiana",
  mapLink: "https://maps.google.com/maps/place//data=!4m2!3m1!1s0x391a81fac0a81229:0x63f673ca7dcd0fd0?entry=s&hl=en",

  dressCode: [],

  /* ---- RSVP (WhatsApp) ---- */
  whatsapp: "919888003149",            /* country code + number, no + sign */
  rsvpBy: "25th Dec 2026",
  rsvpYes: "Yes, I'll be there",
  rsvpNo: "Sending blessings virtually",

  /* ---- closing ---- */
  closing: "Your presence and blessings will make our day complete.",
  families: "With love,\nThe Bedi & Kalsi Families",   // \n = new line
  hashtag: "#ChhaviWedsSahibdeep",
  music: "music/song.mp3",

  theme: { ink: "#4a3f33", blue: "#8a6f45", sky: "#efe6d4", mist: "#fbf8f1", gold: "#b08d4f" },

  hideSections: ["dress", "story", "postcard"]
};
