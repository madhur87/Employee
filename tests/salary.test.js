const request = require("supertest");
const app = require("../src/app");
const db = require("../src/db/db");


beforeEach(() => {
    // Clear the database before each test
    db.prepare("DELETE FROM employees").run();
})

describe("Salary CRUD", () => {
    it("should calculate net salary for India", async () => {
        const createRes = await request(app).post("/employees").send({
            fullName: "Ajay Kumar",
            jobTitle: "Software Engineer",
            country: "India",
            salary: 50000
        });

        const id = createRes.body.id;
        const res = await request(app).get(`/salary/${id}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.net).toBe(45000);
        expect(res.body.gross).toBe(50000);
        expect(res.body.deduction).toBe(5000);
    });
});