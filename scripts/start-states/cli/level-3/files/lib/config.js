const fs = require("fs");
const path = require("path");

function readConfig() {
  const file = path.join(process.cwd(), ".patchwork.yml");
  if (!fs.existsSync(file)) {
    return { server: "https://patchwork.internal" };
  }
  const server = fs.readFileSync(file, "utf8").match(/server:\s*(\S+)/);
  return { server: server ? server[1] : "https://patchwork.internal", unused: undefinedSetting };
}

module.exports = { readConfig };
