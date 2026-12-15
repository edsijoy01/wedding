// EDIT THIS FILE ONLY, to make an invitation for a new couple.
window.INVITE = {
  couple: { a: "Afia", b: "Moses" },
  date: "2026-12-20",            // YYYY-MM-DD
  time: "14:00",                 // 24h
  dateText: "20th December 2026",
  timeText: "Ceremony starts at 2:00 PM",
  message: "With joy in our hearts, we invite you to celebrate the day we begin our forever. Your presence will mean the world to us.",
  venue: { name: "Venue name", address: "Muhanga, Rwanda", mapUrl: "" }, // mapUrl optional; blank = Google Maps search
  photo: "assets/couple.jpg",
  music: "assets/music.mp3",     // background song (remove the line for no music)
  musicVolume: 0.6,              // 0 to 1
  cutout: "assets/couple-cut.png", // transparent PNG of the couple for Design A (optional; falls back to photo)
  micBlow: true,                 // true = blow into the mic OR tap/swipe. false = tap/swipe only, no mic permission asked
  curtainDelay: 2000             // ms between the glitter clearing and the curtains opening
};
