// Lasses sida (/lasse) — ersätter de gamla sidorna /lasse och /dj på WordPress.

export const lasse = {
  rubrik: "DJ Lasse",
  ingress:
    "Lasses erfarenhet som DJ sträcker sig mer än 20 år bakåt i tiden. Med Radio Stella och Radio Öresund i bagaget har han både den tekniska och den musikaliska kunskapen.",
  bild: "/bilder/lasse-kryssning.jpg",
  bildtext: "Lasse på kryssning, december 2016",
  logga: "/bilder/dj-lasse-logo.png",

  bluesky: "https://bsky.app/profile/seatower.bsky.social",

  // Ljudklipp från radiotiden, på SoundCloud. Lägg till ett nytt genom att
  // kopiera en rad och byta spårnumret (siffran i SoundCloud-länken
  // "api.soundcloud.com/tracks/NNNN" — fås via Dela → Bädda in).
  radioklipp: [
    { titel: "Radio Stella", sparId: "137722234" },
    { titel: "Radioseven 1", sparId: "137724616" },
    { titel: "Radioseven 2", sparId: "137724614" },
    { titel: "Radioseven 3", sparId: "137724609" },
  ],
};
