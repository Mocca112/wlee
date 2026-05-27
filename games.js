// =============================================
// GAME DATA - Edit this file to add/remove games
// =============================================

const GAMES = [
  {
    id: "genshin",
    name: "Genshin Impact",
    category: "RPG",
    url: "https://genshin.hoyoverse.com",
    icon: "⚔️",
    color: "#4FC3F7",
    description: "Open-world action RPG",
    shortcuts: [
      { label: "Official Site", url: "https://genshin.hoyoverse.com" },
      { label: "HoyoLab", url: "https://www.hoyolab.com" },
      { label: "Fandom Wiki", url: "https://genshin-impact.fandom.com" },
      { label: "Interactive Map", url: "https://genshin-impact-map.appsample.com" },
    ],
  },
  {
    id: "honkai",
    name: "Honkai: Star Rail",
    category: "RPG",
    url: "https://hsr.hoyoverse.com",
    icon: "🚂",
    color: "#CE93D8",
    description: "Turn-based space fantasy RPG",
    shortcuts: [
      { label: "Official Site", url: "https://hsr.hoyoverse.com" },
      { label: "HoyoLab", url: "https://www.hoyolab.com/honkai-star-rail" },
      { label: "Fandom Wiki", url: "https://honkai-star-rail.fandom.com" },
      { label: "Prydwen Tier List", url: "https://www.prydwen.gg" },
    ],
  },
  {
    id: "valorant",
    name: "Valorant",
    category: "FPS",
    url: "https://playvalorant.com",
    icon: "🎯",
    color: "#FF4655",
    description: "5v5 character-based tactical FPS",
    shortcuts: [
      { label: "Official Site", url: "https://playvalorant.com" },
      { label: "Tracker.gg", url: "https://tracker.gg/valorant" },
      { label: "VAL Stats", url: "https://valstats.net" },
      { label: "Patch Notes", url: "https://playvalorant.com/en-us/news/game-updates/" },
    ],
  },
  {
    id: "minecraft",
    name: "Minecraft",
    category: "Sandbox",
    url: "https://www.minecraft.net",
    icon: "⛏️",
    color: "#8BC34A",
    description: "Build, explore, and survive",
    shortcuts: [
      { label: "Official Site", url: "https://www.minecraft.net" },
      { label: "Minecraft Wiki", url: "https://minecraft.wiki" },
      { label: "CurseForge Mods", url: "https://www.curseforge.com/minecraft" },
      { label: "Modrinth", url: "https://modrinth.com" },
    ],
  },
  {
    id: "lol",
    name: "League of Legends",
    category: "MOBA",
    url: "https://www.leagueoflegends.com",
    icon: "🏆",
    color: "#C89B3C",
    description: "5v5 strategic MOBA",
    shortcuts: [
      { label: "Official Site", url: "https://www.leagueoflegends.com" },
      { label: "OP.GG", url: "https://www.op.gg" },
      { label: "U.GG Tier List", url: "https://u.gg" },
      { label: "League Wiki", url: "https://leagueoflegends.fandom.com" },
    ],
  },
  {
    id: "steam",
    name: "Steam",
    category: "Platform",
    url: "https://store.steampowered.com",
    icon: "🎮",
    color: "#66B2FF",
    description: "PC gaming platform",
    shortcuts: [
      { label: "Store", url: "https://store.steampowered.com" },
      { label: "Community", url: "https://steamcommunity.com" },
      { label: "SteamDB", url: "https://www.steamdb.info" },
      { label: "ProtonDB", url: "https://www.protondb.com" },
    ],
  },
];

// =============================================
// TIMEZONE CONFIG - Edit to add/remove zones
// =============================================

const TIMEZONES = [
  { label: "UTC / GMT+0", offset: 0 },
  { label: "WIB (GMT+7)", offset: 7 },
  { label: "WITA (GMT+8)", offset: 8 },
  { label: "WIT (GMT+9)", offset: 9 },
  { label: "JST - Japan (GMT+9)", offset: 9 },
  { label: "KST - Korea (GMT+9)", offset: 9 },
  { label: "SGT - Singapore (GMT+8)", offset: 8 },
  { label: "CST - China (GMT+8)", offset: 8 },
  { label: "IST - India (GMT+5:30)", offset: 5.5 },
  { label: "CET - Central Europe (GMT+1)", offset: 1 },
  { label: "CEST - Central Europe Summer (GMT+2)", offset: 2 },
  { label: "GMT - UK (GMT+0)", offset: 0 },
  { label: "EST - US East (GMT-5)", offset: -5 },
  { label: "PST - US West (GMT-8)", offset: -8 },
];
