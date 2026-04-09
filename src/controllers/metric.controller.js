const db = require("../db/db");

const getMetricByCountry = (req, res) => {

    const rows = db.prepare(`
    SELECT MIN(salary) as min,
           MAX(salary) as max,
           AVG(salary) as avg
    FROM employees
    WHERE country = ?
  `).get(req.params.country);

    res.status(200).json({
        min: rows.min,
        max: rows.max,
        avg: Number(rows.avg?.toFixed(2))
    });
};

const getMetricByjobTitle = (req, res) => {
    const rows = db.prepare(`
    SELECT MIN(salary) as min,
           MAX(salary) as max,
           AVG(salary) as avg
    FROM employees
    WHERE jobTitle = ?
  `).get(req.params.jobTitle);

    res.status(200).json({
        min: rows.min,
        max: rows.max,
        avg: Number(rows.avg?.toFixed(2))
    });
};


module.exports = {
    getMetricByCountry,
    getMetricByjobTitle
};