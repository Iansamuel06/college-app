const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// 🔴 REQUIRED for Firebase (mjs files)
config.resolver.sourceExts.push("mjs");

module.exports = config;
