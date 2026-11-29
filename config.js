// ==========================================
// HIER KANNST DU ALLES EINSTELLEN
// ==========================================

const PROFILE_CONFIG = {

  discordId: "1164660336578797690",

  description: "Hey, Willkommen auf meine Biografie-page :)",

  customAvatarUrl: "https://media.discordapp.net/attachments/1383143950671544511/1575903636452548799/logo.png?ex=6b0afa21&is=6b09a8a1&hm=d50006bb5d1b955b9cb30d01d9b4e097b89d6507b8cdd12bd964b356ad4f3088&format=webp&quality=lossless&width=768&height=768",

  links: [
    {
      name: "YouTube",
      subName: "J4NN1KK",
      url: "https://www.youtube.com/@J4NN1KK",
      icon: "youtube"
    },
    {
      name: "Twitch",
      subName: "zxjxnnik",
      url: "https://www.twitch.tv/zxjxnnik",
      icon: "twitch"
    },
    {
      name: "GitHub",
      subName: "xJ4NN1K",
      url: "https://github.com/xJ4NN1K",
      icon: "github"
    },
    {
      name: "NoRisk Skin View",
      subName: "",
      url: "https://nrc-skin-view-api.fly.dev/?player=_j4nn1k",
      icon: "/icons/NRCSkinView.png"
    },
    {
      name: "Streamelements",
      subName: "Donate",
      url: "https://streamelements.com/j4nn1kk/tip",
      icon: "streamelements"
    }
  ],

  emotes: {
    musicVibes: [
      "ballettspin",
      "vibedance",
      "floss",
      "dab",
      "griddy",
      "takethel",
      "party"
    ],

    idleVibes: [
      "waving",
      "bunnyhop",
      "floss",
      "clap",
      "cheer",
      "sit",
      "launcheridle2"
    ],

    sleep: "launcheridle2",

    status: {
      online: "waving",
      idle: "sleepy",
      dnd: "zombie",
      offline: "dead"
    }
  },

  nightTime: {
    start: 23,
    end: 6
  },

  // ==========================================
  // NEU: Skin-Viewer Einstellungen (optional)
  // Alle Felder haben sinnvolle Defaults im script.js
  // ==========================================
  skinViewer: {
    player:     "_j4nn1k",              // Minecraft Name
    rotation:   -30.25217158290741,     // Startwinkel
    tilt:       10.13003412401277,      // Vertikale Neigung
    headfollow: true,                   // Kopf folgt dem Mauszeiger
    layer3d:    true,                   // Zweitlayer stärker extrudieren
    nametag:    false,                  // Nametag anzeigen?
    nameicon:   false,                  // NoRisk-Icon anzeigen?
    speed:      1,                      // Animationsgeschwindigkeit 0.25–2
    mode:       null                    // "2d" | "3d" | null (Standard)
  }
};
