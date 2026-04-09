const request = require("supertest");
const app = require("../src/app");

describe("Employee CRUD", () => {
    it("should create an employee", async () => {
        const res = await request(app).post("/employees").send({
            fullName: "Ajay Kumar",
            jobTitle: "Software Engineer",
            country: "India",
            salary: 500000
        });

        expect(res.statusCode).toBe(201);
        expect(res.body.fullName).toBe("Ajay Kumar");
    });

    it("should get all employees", async () => {
        const res = await request(app).get("/employees");
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });

    it("should get an employee by ID", async () => {
        const createRes = await request(app).post("/employees").send({
            fullName: "Ajay Kumar",
            jobTitle: "Software Engineer",
            country: "India",
            salary: 500000
        });
        const employeeId = createRes.body.id;

        const res = await request(app).get(`/employees/${employeeId}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.id).toBe(employeeId);
    });

    it("update employee", async () => {
        const createRes = await request(app).post("/employees").send({
            fullName: "Ajay Kumar",
            jobTitle: "Software Engineer",
            country: "India",
            salary: 500000
        });
        const employeeId = createRes.body.id;
        const res = await request(app).put(`/employees/${employeeId}`).send({
            fullName: "Ajay Kumar",
            jobTitle: "Senior Software Engineer",
            country: "India",
            salary: 700000
        });
        expect(res.statusCode).toBe(200);
        expect(res.body.jobTitle).toBe("Senior Software Engineer");
    });

    it("delete employee", async () => {
        const createRes = await request(app).post("/employees").send({
            fullName: "Ajay Kumar",
            jobTitle: "Software Engineer",
            country: "India",
            salary: 500000
        });
        const employeeId = createRes.body.id;
        const res = await request(app).delete(`/employees/${employeeId}`);
        expect(res.statusCode).toBe(204);
    })
});