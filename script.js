// ===================== NEBULA CANVAS =====================
const canvas = document.getElementById('nebula-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];
let mouse = { x: -1000, y: -1000 };

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  initParticles();
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5 + 0.5;
    this.baseAlpha = Math.random() * 0.5 + 0.1;
    this.alpha = this.baseAlpha;
    this.twinkleSpeed = Math.random() * 0.02 + 0.005;
    this.twinkleDir = 1;
    const colors = ['255, 255, 255', '120, 180, 255', '180, 120, 255', '255, 150, 200'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 150) {
      const force = (150 - dist) / 150;
      this.x -= (dx / dist) * force * 2;
      this.y -= (dy / dist) * force * 2;
    }
    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
    this.alpha += this.twinkleSpeed * this.twinkleDir;
    if (this.alpha > this.baseAlpha + 0.3) this.twinkleDir = -1;
    if (this.alpha < this.baseAlpha - 0.1) this.twinkleDir = 1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const particleCount = Math.floor((width * height) / 10000);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = 'lighter';
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}

resize();
animate();

// ===================== ICONS FÜR LINKS =====================
const SVG_ICONS = {
  youtube: `<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>`,
  twitch: `<path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>`,
  github: `<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>`,
  link: `<path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>`
};

// ===================== CONFIG ANWENDEN =====================
const DISCORD_ID = PROFILE_CONFIG.discordId;

document.getElementById('descriptionText').textContent = PROFILE_CONFIG.description;

const linksContainer = document.getElementById('linksContainer');
PROFILE_CONFIG.links.forEach(link => {
  const a = document.createElement('a');
  a.href = link.url.replace(/^http:\/\//i, "https://");
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.className = "glass-link-button";
  
  const iconSvg = SVG_ICONS[link.icon] || SVG_ICONS['link'];
  
  a.innerHTML = `
    <span class="btn-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${iconSvg}</svg></span>
    <span class="btn-label">${link.name} <span class="btn-dot">•</span> ${link.subName}</span>
    <svg class="btn-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
  `;
  linksContainer.appendChild(a);
});

// ===================== AVATAR & SKIN LOGIK =====================
let discordAvatarUrl = "https://cdn.discordapp.com/embed/avatars/0.png"; // Fallback
let useCustomAvatar = false;
let primaryImgFailed = false;

const profileImg = document.getElementById('profileImg');

if (PROFILE_CONFIG.customAvatarUrl && PROFILE_CONFIG.customAvatarUrl.trim() !== "") {
  profileImg.src = PROFILE_CONFIG.customAvatarUrl;
  useCustomAvatar = true;
} else {
  profileImg.src = discordAvatarUrl;
}

profileImg.onerror = function() {
  if (useCustomAvatar) {
    console.warn("Eigenes Profilbild konnte nicht geladen werden. Nutze Discord-Avatar.");
    useCustomAvatar = false;
  }
  primaryImgFailed = true;
  
  if (discordAvatarUrl && this.src !== discordAvatarUrl) {
    this.src = discordAvatarUrl;
  }
};

const skinIdle = document.getElementById("skinIdle");
const skinEmote = document.getElementById("skinEmote");
let isMusicPlayingState = null;
let emoteTimeout = null;
let idleTimer = null; // Timer für die Ruhe-Animationen

skinIdle.src = `https://nrc-skin-view-api.fly.dev/?player=_j4nn1k&embed=1&bg=transparent&rotation=-30.25217158290741&tilt=10.13003412401277&lock=1&transparent=1`;

const frame = document.getElementById('glassFrame');
frame.addEventListener('mousemove', (e) => {
  const rect = frame.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  frame.style.setProperty('--mouse-x', `${x}%`);
  frame.style.setProperty('--mouse-y', `${y}%`);
});

const STATUS_MAP = {
  online:  { color: "#3ba55d", label: "Online" },
  idle:    { color: "#faa81a", label: "Abwesend" },
  dnd:     { color: "#ed4245", label: "Bitte nicht stören" },
  offline: { color: "#747f8d", label: "Offline" }
};

function triggerEmote(emoteName, duration = 4000) {
  const safeEmote = emoteName ? emoteName.toLowerCase().replace(/\s+/g, '') : '';
  const emoteUrl = safeEmote
    ? `https://nrc-skin-view-api.fly.dev/?player=_j4nn1k&emote=${safeEmote}&embed=1&bg=transparent&rotation=-30.25217158290741&tilt=10.13003412401277&lock=1&transparent=1`
    : `https://nrc-skin-view-api.fly.dev/?player=_j4nn1k&embed=1&bg=transparent&rotation=-30.25217158290741&tilt=10.13003412401277&lock=1&transparent=1`;

  if (skinEmote.src === emoteUrl && skinEmote.classList.contains("visible")) return;

  skinEmote.src = emoteUrl;
  
  skinEmote.onload = () => {
    skinEmote.classList.remove("hidden");
    skinEmote.classList.add("visible");
    skinIdle.classList.remove("visible");
    skinIdle.classList.add("hidden");
    skinEmote.onload = null;
  };

  if (emoteTimeout) clearTimeout(emoteTimeout);
  if (duration !== 9999999) {
    emoteTimeout = setTimeout(() => {
      updateBaseSkin();
    }, duration);
  }
}

function resetEmote() {
  skinIdle.classList.remove("hidden");
  skinIdle.classList.add("visible");
  skinEmote.classList.remove("visible");
  skinEmote.classList.add("hidden");
  skinEmote.src = "";
}

// NEU: Zufällige Idle-Animationen abspielen
function startIdleTimer() {
  if (idleTimer) clearTimeout(idleTimer);
  
  // Warte zufällig zwischen 15 und 25 Sekunden
  const delay = Math.random() * 10000 + 15000; 
  
  idleTimer = setTimeout(() => {
    // Nur abspielen, wenn keine Musik läuft und der Skin gerade nichts tut
    if (!isMusicPlayingState && !skinEmote.classList.contains("visible")) {
      const idle = PROFILE_CONFIG.emotes.idleVibes[Math.floor(Math.random() * PROFILE_CONFIG.emotes.idleVibes.length)];
      triggerEmote(idle, 4000);
    }
    startIdleTimer(); // Timer für die nächste Aktion starten
  }, delay);
}

function updateBaseSkin() {
  // Wenn Musik läuft: Vibes abspielen und Idle-Timer stoppen
  if (isMusicPlayingState) {
    if (idleTimer) clearTimeout(idleTimer);
    const vibe = PROFILE_CONFIG.emotes.musicVibes[Math.floor(Math.random() * PROFILE_CONFIG.emotes.musicVibes.length)];
    triggerEmote(vibe, 9999999);
    return;
  }

  // Wenn Nacht ist: Schlafen und Idle-Timer stoppen
  const hour = new Date().getHours();
  const isNight = (hour >= PROFILE_CONFIG.nightTime.start || hour < PROFILE_CONFIG.nightTime.end);
  
  if (isNight) {
    if (idleTimer) clearTimeout(idleTimer);
    triggerEmote(PROFILE_CONFIG.emotes.sleep, 9999999);
  } else {
    // Wenn weder Musik noch Nacht: Zurück zur Ruhepose und Idle-Timer starten
    resetEmote();
    startIdleTimer();
  }
}

document.getElementById("avatarStatusDot").addEventListener("click", () => {
  const currentStatus = document.getElementById("avatarStatusDot").title;
  let emote = PROFILE_CONFIG.emotes.status.offline;
  if (currentStatus === "Online") emote = PROFILE_CONFIG.emotes.status.online;
  else if (currentStatus === "Abwesend") emote = PROFILE_CONFIG.emotes.status.idle;
  else if (currentStatus === "Bitte nicht stören") emote = PROFILE_CONFIG.emotes.status.dnd;
  
  triggerEmote(emote, 4000);
});

// ===================== LYRICS LOGIK =====================
const lyricsWrapper = document.getElementById('lyricsWrapper');
const lyricsText = document.getElementById('lyricsText');
const lyricsTitle = document.getElementById('lyricsTitle');

let currentLyricsKey = "";
let syncedLines = [];
let activeLineIndex = -1;
let spotifyStartMs = null;
let lyricsRaf = null;

function getMusicInfo(data) {
  const activities = data.activities || [];
  if (data.listening_to_spotify && data.spotify) {
    return {
      source: "Spotify",
      title: data.spotify.song,
      artist: data.spotify.artist,
      album: data.spotify.album || "",
      duration: data.spotify.timestamps?.end && data.spotify.timestamps?.start
        ? Math.round((data.spotify.timestamps.end - data.spotify.timestamps.start) / 1000)
        : null,
      timestamps: data.spotify.timestamps || null
    };
  }
  const ytMusic = activities.find(a => a.name && a.name.toLowerCase().includes("youtube music"));
  if (ytMusic) {
    let title = ytMusic.details || "";
    let artist = ytMusic.state || "";
    if (!artist && title.includes(" – ")) {
      const parts = title.split(" – ");
      title = parts[0].trim();
      artist = parts[1].trim();
    }
    if (title) {
      return { source: "YouTube Music", title, artist, album: "", duration: null, timestamps: ytMusic.timestamps || null };
    }
  }
  const genericMusic = activities.find(a => a.type === 2 && a.name && !a.name.toLowerCase().includes("youtube music"));
  if (genericMusic) {
    return {
      source: genericMusic.name,
      title: genericMusic.details || "",
      artist: genericMusic.state || "",
      album: "",
      duration: null,
      timestamps: genericMusic.timestamps || null
    };
  }
  return null;
}

function parseLrcTime(timeStr) {
  const match = timeStr.match(/(\d{1,2}):(\d{2})\.(\d{2,3})/);
  if (!match) return null;
  const minutes = parseInt(match[1], 10);
  const seconds = parseInt(match[2], 10);
  const fraction = match[3];
  const ms = fraction.length === 3 ? parseInt(fraction, 10) : parseInt(fraction, 10) * 10;
  return minutes * 60 + seconds + ms / 1000;
}

function parseSyncedLyrics(lrcText) {
  if (!lrcText) return [];
  const lines = lrcText.split("\n");
  const result = [];
  for (const line of lines) {
    const timeMatches = [...line.matchAll(/\[(\d{1,2}:\d{2}\.\d{2,3})\]/g)];
    if (timeMatches.length === 0) continue;
    const lastMatch = timeMatches[timeMatches.length - 1];
    const text = line.slice(lastMatch.index + lastMatch[0].length).trim();
    if (!text) continue;
    for (const m of timeMatches) {
      const time = parseLrcTime(m[1]);
      if (time !== null) result.push({ time, text });
    }
  }
  result.sort((a, b) => a.time - b.time);
  return result;
}

function startLyricsSync() {
  if (lyricsRaf) cancelAnimationFrame(lyricsRaf);
  const tick = () => {
    updateLyricsPlayback();
    lyricsRaf = requestAnimationFrame(tick);
  };
  tick();
}

function updateLyricsPlayback() {
  if (!syncedLines.length || !spotifyStartMs) return;
  const elapsed = (Date.now() - spotifyStartMs) / 1000;
  let idx = -1;
  for (let i = 0; i < syncedLines.length; i++) {
    if (syncedLines[i].time <= elapsed) idx = i;
    else break;
  }
  if (idx === -1) return;

  const lines = document.querySelectorAll(".lyric-line");
  
  if (idx !== activeLineIndex) {
    const prev = lines[activeLineIndex];
    if (prev) {
      prev.classList.remove("active");
      prev.style.removeProperty("--read-p");
    }
    const cur = lines[idx];
    if (cur) {
      cur.classList.add("active");
      cur.style.setProperty("--read-p", "0");
    }
    activeLineIndex = idx;

    const inner = document.getElementById("lyricsLines");
    if (inner && lines.length > 0) {
      let offset = 0;
      for (let i = 0; i < idx - 1; i++) {
        if (lines[i]) {
          offset += lines[i].offsetHeight;
        }
      }
      inner.style.transform = `translateY(-${offset}px)`;
    }
  }

  const cur = lines[idx];
  if (cur) {
    const cl = syncedLines[idx];
    const next = syncedLines[idx + 1];
    const end = next ? next.time : cl.time + 4;
    const dur = Math.max(0.4, end - cl.time);
    const p = Math.min(1, Math.max(0, (elapsed - cl.time) / dur));
    cur.style.setProperty("--read-p", p.toFixed(3));
  }
}

function hideLyrics() {
  lyricsWrapper.classList.remove('active');
  if (lyricsRaf) { cancelAnimationFrame(lyricsRaf); lyricsRaf = null; }
  currentLyricsKey = "";
  activeLineIndex = -1;
  syncedLines = [];
  spotifyStartMs = null;
  lyricsText.classList.remove("synced");
  lyricsText.innerHTML = "";
}

async function fetchLyrics(musicInfo) {
  if (!musicInfo || !musicInfo.title) {
    hideLyrics();
    return;
  }
  const key = `${musicInfo.title}|${musicInfo.artist}|${musicInfo.duration || ""}`;
  if (key === currentLyricsKey) return;
  currentLyricsKey = key;

  lyricsTitle.textContent = "Lyrics werden geladen…";
  lyricsText.innerHTML = "";
  lyricsText.classList.remove("synced");
  lyricsWrapper.classList.add("active");

  if (lyricsRaf) {
    cancelAnimationFrame(lyricsRaf);
    lyricsRaf = null;
  }

  const params = new URLSearchParams({
    track_name: musicInfo.title,
    artist_name: musicInfo.artist || ""
  });
  if (musicInfo.album) params.set("album_name", musicInfo.album);
  if (musicInfo.duration) params.set("duration", musicInfo.duration);

  try {
    const res = await fetch(`https://lrclib.net/api/get?${params.toString()}`, {
      headers: { "Lrclib-Client": "J4NN1K-Profile/1.0 (https://github.com/J4NN1KK)" }
    });
    if (!res.ok) { hideLyrics(); return; }

    const data = await res.json();
    if (data.instrumental) {
      lyricsTitle.textContent = "Instrumental";
      lyricsText.textContent = "🎵 Instrumental – keine Lyrics vorhanden";
      return;
    }

    const synced = data.syncedLyrics || "";
    const plain = data.plainLyrics || "";
    lyricsTitle.textContent = `${data.trackName} – ${data.artistName}`;

    if (synced.trim()) {
      syncedLines = parseSyncedLyrics(synced);
      spotifyStartMs = musicInfo.timestamps?.start || null;

      if (syncedLines.length === 0) {
        lyricsText.textContent = plain || "";
        return;
      }

      lyricsText.innerHTML = "";
      lyricsText.classList.add("synced");

      const inner = document.createElement("div");
      inner.className = "lyrics-lines";
      inner.id = "lyricsLines";

      syncedLines.forEach((line, idx) => {
        const span = document.createElement("span");
        span.className = "lyric-line";
        span.dataset.index = idx;
        span.textContent = line.text;
        inner.appendChild(span);
      });
      lyricsText.appendChild(inner);
      activeLineIndex = -1;
      startLyricsSync();
    } else if (plain.trim()) {
      lyricsText.textContent = plain;
      syncedLines = [];
      spotifyStartMs = null;
    } else {
      hideLyrics();
    }
  } catch (e) {
    console.error(e);
    hideLyrics();
  }
}

// ===================== RPC LOGIK =====================
function resolveAssetUrl(asset, appId) {
  if (!asset) return "";
  
  let url = "";
  if (asset.startsWith("mp:external/")) {
    let path = asset.replace("mp:external/", "");
    path = path.replace(/^https?:\/\//i, ""); 
    url = "https://media.discordapp.net/external/" + path;
  } else if (asset.startsWith("spotify:")) {
    url = "https://i.scdn.co/image/" + asset.replace("spotify:", "");
  } else if (appId) {
    url = `https://cdn.discordapp.com/app-assets/${appId}/${asset}.png`;
  }
  
  return url.replace(/^http:\/\//i, "https://");
}

function updateLanyardUI(data) {
  if (!data) return;

  const user = data.discord_user;
  if (user) {
    if (user.avatar) {
      const ext = user.avatar.startsWith("a_") ? "gif" : "png";
      discordAvatarUrl = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=512`;
    } else {
      const defaultIndex = Number((BigInt(user.id) >> 22n) % 6n);
      discordAvatarUrl = `https://cdn.discordapp.com/embed/avatars/${defaultIndex}.png`;
    }

    if (!useCustomAvatar) {
      profileImg.src = discordAvatarUrl;
    }
  }

  const statusKey = data.discord_status || "offline";
  const statusInfo = STATUS_MAP[statusKey] || STATUS_MAP.offline;
  document.documentElement.style.setProperty("--status-color", statusInfo.color);
  document.getElementById("avatarStatusDot").title = statusInfo.label;

  const activities = data.activities || [];
  const rpcActivity = activities.find(a => a.type !== 4);

  const rpcCard = document.getElementById("rpcCard");
  
  if (!rpcActivity) {
    rpcCard.classList.remove("active");
  } else {
    const rpcBadge = document.getElementById("rpcBadge");
    const rpcTitle = document.getElementById("rpcTitle");
    const rpcSubtitle = document.getElementById("rpcSubtitle");
    const rpcLargeImg = document.getElementById("rpcLargeImg");
    const rpcSmallImg = document.getElementById("rpcSmallImg");

    if (rpcActivity.id === "spotify:1" && data.spotify) {
      rpcBadge.textContent = "RPC • Spotify";
      rpcTitle.textContent = data.spotify.song;
      rpcSubtitle.textContent = `von ${data.spotify.artist}`;
      
      const albumArt = (data.spotify.album_art_url || "").replace(/^http:\/\//i, "https://");
      rpcLargeImg.src = albumArt;
      rpcLargeImg.style.display = albumArt ? "block" : "none";
      rpcSmallImg.style.display = "none";
    } else {
      const typeLabels = {
        0: "RPC • Spielt",
        1: "RPC • Streamt",
        2: "RPC • Hört",
        3: "RPC • Schaut",
        5: "RPC • Aktiv"
      };
      rpcBadge.textContent = typeLabels[rpcActivity.type] || "RPC";
      rpcTitle.textContent = rpcActivity.name || "";

      const subParts = [rpcActivity.details, rpcActivity.state].filter(Boolean);
      rpcSubtitle.textContent = subParts.join(" • ");

      const largeUrl = resolveAssetUrl(rpcActivity.assets?.large_image, rpcActivity.application_id);
      const smallUrl = resolveAssetUrl(rpcActivity.assets?.small_image, rpcActivity.application_id);

      if (largeUrl) {
        rpcLargeImg.src = largeUrl;
        rpcLargeImg.style.display = "block";
      } else if (discordAvatarUrl) {
        rpcLargeImg.src = discordAvatarUrl;
        rpcLargeImg.style.display = "block";
      } else {
        rpcLargeImg.style.display = "none";
      }

      if (smallUrl) {
        rpcSmallImg.src = smallUrl;
        rpcSmallImg.style.display = "block";
      } else {
        rpcSmallImg.style.display = "none";
      }
    }

    rpcCard.classList.add("active");
  }

  const musicInfo = getMusicInfo(data);
  const isMusicPlaying = !!musicInfo; 
  
  if (isMusicPlaying !== isMusicPlayingState) {
      isMusicPlayingState = isMusicPlaying;
      updateBaseSkin();
  }

  if (musicInfo) {
    fetchLyrics(musicInfo);
  } else {
    hideLyrics();
  }
}

fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`)
  .then(res => res.json())
  .then(json => {
    if (json.success) updateLanyardUI(json.data);
  })
  .catch(() => {});

function connectLanyardWS() {
  const ws = new WebSocket("wss://api.lanyard.rest/socket");
  let heartbeatInterval;

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);

    if (msg.op === 1) {
      ws.send(JSON.stringify({
        op: 2,
        d: { subscribe_to_id: DISCORD_ID }
      }));
      heartbeatInterval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ op: 3 }));
        }
      }, msg.d.heartbeat_interval);
    }

    if (msg.op === 0 && (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE")) {
      updateLanyardUI(msg.d);
    }
  };

  ws.onclose = () => {
    clearInterval(heartbeatInterval);
    setTimeout(connectLanyardWS, 5000);
  };
}

connectLanyardWS();