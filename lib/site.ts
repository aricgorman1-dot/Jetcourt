export const site = {
  name: "JetCourt",
  url: "https://jetcourt.com",
  tagline: "7v7 aerial team sport",
  description:
    "JetCourt is a seven-a-side flying team sport for iPhone. Ride a carbon broom, pass through traffic and score through three gates. Play offline, no account required.",
  supportEmail: "support@jetcourt.com",
  appStoreUrl: "https://apps.apple.com/us/app/id6850392853",
  /** The footage shows version 1.2. Set to true once Apple releases it, and the "coming in the next update" labels go away. */
  newVersionLive: false,
  /** Build 16: the direct Reels button. Set to false if it is deferred; the support and privacy pages then drop the direct-transfer wording. */
  directReels: true,
  price: "0",
  priceCurrency: "USD",
  hashtag: "JetCourt",
};

export const socials = [
  { name: "X", handle: "#JetCourt on X", url: "https://x.com/hashtag/JetCourt" },
  { name: "Instagram", handle: "#jetcourt on Instagram", url: "https://www.instagram.com/explore/tags/jetcourt/" },
  { name: "TikTok", handle: "#jetcourt on TikTok", url: "https://www.tiktok.com/tag/jetcourt" },
  { name: "Facebook", handle: "#jetcourt on Facebook", url: "https://www.facebook.com/hashtag/jetcourt" },
];

export const faqs = [
  {
    q: "What is JetCourt?",
    a: "JetCourt is a seven-a-side aerial team sport for iPhone. You fly a carbon broom around a stadium, pass to teammates and throw the ball through one of three gates. Matches are played offline against the computer.",
  },
  {
    q: "How do you score in JetCourt?",
    a: "There are three gates at each end. A shot through either outside gate is worth two points. A shot through the high center gate is worth three. The team with the most points at full time wins, and a tie goes to a penalty shootout.",
  },
  {
    q: "Where can I get JetCourt?",
    a: "JetCourt is out now on the App Store for iPhone.",
  },
  {
    q: "How much does JetCourt cost?",
    a: "JetCourt is free to download on the App Store. There are no ads.",
  },
  {
    q: "Do I need an account or an internet connection?",
    a: "No. JetCourt runs on your iPhone without an account, and you can play full matches offline against the computer.",
  },
  {
    q: "What devices does JetCourt run on?",
    a: "JetCourt is built for iPhone and is played in landscape.",
  },
  {
    q: "How long is a match?",
    a: "A standard match is two halves of about three minutes each. If the score is level at full time, a penalty shootout decides it.",
  },
  {
    q: "What modes are in the game?",
    a: "You can play a single match with any of six clubs at Rookie, Club or Elite difficulty, take a club through a cup, learn the controls in a guided tutorial, and practice penalties as either the shooter or the keeper.",
  },
];

/** Shown beside footage of features the App Store version does not have yet. */
export const nextUpdate = site.newVersionLive ? null : "Coming in the next free update";
