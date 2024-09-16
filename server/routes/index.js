const localAuth = require("./localAuth");
const googleAuth = require("./googleAuth");
const linkedInAuth = require("./linkedinAuth");
const githubAuth = require("./githubAuth");
const profile = require("./profiles");
const events = require("./events");
const resources = require("./resources");
const feedback = require("./feedback");
const contact = require("./contacts");
const teams = require("./teams");
const userCount = require("./userCount")
const refresh = require("./refresh.js")

module.exports = {localAuth,googleAuth,linkedInAuth,githubAuth,profile,events,resources,feedback,contact,teams, userCount, refresh};


