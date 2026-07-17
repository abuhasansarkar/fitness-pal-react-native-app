const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");
const path = require("path");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Ensure Metro watches the src/ directory and resolves node_modules from root
config.watchFolders = [path.resolve(__dirname, "src")];

config.resolver = {
  ...config.resolver,
  // Allow Metro to find node_modules from the project root when resolving
  // files inside src/
  nodeModulesPaths: [path.resolve(__dirname, "node_modules")],
};

module.exports = withNativewind(config);
