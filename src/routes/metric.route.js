const Router = require("express").Router();
const { getMetricByCountry, getMetricByjobTitle } = require("../controllers/metric.controller")

Router.get("/country/:country", getMetricByCountry)
Router.get("/jobTitle/:jobTitle", getMetricByjobTitle)

module.exports = Router;