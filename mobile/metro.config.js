const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Enable monorepo package resolution
config.watchFolders = [__dirname, `${__dirname}/../packages`];
config.resolver.nodeModulesPaths = [
  `${__dirname}/node_modules`,
  `${__dirname}/../../node_modules`,
];

module.exports = config;
