const PROFILE_CONFIG = {

  discordId: "1164660336578797690",

  description: "Hey, Willkommen auf meine Biografie-page :)",

  customAvatarUrl: "https://avatars.githubusercontent.com/u/296623884?v=4",
  
  // NEU: "grid" = nebeneinander, "column" = untereinander
  layout: "grid", 
  
  // Deine Links
  // Hinweis im Hinterkopf: Ordner-Einträge nutzen `folder: true`, `color` und ein verschachteltes `links: [...]`-Array.
  links: [
    {
      name: "YouTube",
      subName: "J4NN1KK",
      url: "https://www.youtube.com/@J4NN1KK",
      icon: "youtube",
      color: "#ff0000" // Rote Tönung für YouTube
    },
    {
      name: "Twitch",
      subName: "zxjxnnik",
      url: "https://www.twitch.tv/zxjxnnik",
      icon: "twitch",
      color: "#9146ff" // Lila Tönung für Twitch
    },
    {
      name: "GitHub",
      subName: "xJ4NN1K",
      url: "https://github.com/xJ4NN1K",
      icon: "github"
    },
    {
      name: "NoRisk Skin View",
      url: "https://nrc-skinview.j4nn1k.workers.dev/?player=_j4nn1k",
      icon: "NRCSkinView"
    },
    {
      name: "Modrinth",
      subName: "j4nn1k",
      url: "https://modrinth.com/user/j4nn1k",
      icon: "modrinth"
    },
    {
      name: "CurseForge",
      subName: "j4nn1k",
      url: "https://www.curseforge.com/members/j4nn1k/projects",
      icon: "curseforge"
    },
    {
      name: "Streamelements",
      subName: "Donate",
      url: "https://streamelements.com/j4nn1kk/tip",
      icon: "streamelements",
      color: "#ff9500" // Orange Tönung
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
