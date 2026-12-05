#!/usr/bin/env node
const { listMine } = require("../lib/pulls");
const { readConfig } = require("../lib/config");

var args = process.argv.slice(2)
var command = args[0]
const verbose = args.includes("--verbose")

if (command == "mine") {
    const config = readConfig()
    listMine(config.server, args[args.indexOf("--repo") + 1]).then(pulls => {
        pulls.forEach(pull => console.log(`#${pull.id} ${pull.title}`))
    })
} else {
    console.log("Usage: patchwork-cli mine --repo <owner/name>")
}
