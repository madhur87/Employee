const Routes = require("express").Router();
const { calculateNetSalary } = require("../controllers/salary.controller");

Routes.get("/:id", calculateNetSalary);

module.exports = Routes;