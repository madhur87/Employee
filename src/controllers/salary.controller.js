const db = require("../db/db");
const calculateNetSalary = (req, res) => {
    const { id } = req.params;
    const employee = db.prepare("SELECT * FROM employees WHERE id = ?").get(id);

    if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
    }

    let deduction = 0;
    if (employee.country === "India") {
        deduction = employee.salary * 0.1; // 10% deduction for India
    } else if (employee.country === "USA") {
        deduction = employee.salary * 0.12; // 12% deduction for USA
    }

    const netSalary = employee.salary - deduction;
    res.status(200).json({ net: netSalary, gross: employee.salary, deduction });
}

module.exports = {
    calculateNetSalary
}