const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname, {
  // [Optional] Enable CSS support
  isCSSEnabled: true,
});

module.exports = withNativeWind(config, {
  input: "./global.css",
  projectRoot: __dirname,
});
