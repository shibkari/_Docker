var express = require("express")
var mongoose = require("mongoose")
var router = express.Router()

/* GET home page. */
router.get("/", function (req, res, next) {
  var connectionStates = {
    0: "disconnected",
    1: "connected",
    2: "connecting",
    3: "disconnecting",
  }

  res.render("index", {
    title: "Dockerized Express App",
    message:
      "Вітаємо! Express-додаток успішно працює у Docker Compose разом із MongoDB.",
    mongoStatus: connectionStates[mongoose.connection.readyState] || "unknown",
  })
})

module.exports = router
