const db = require("../src/db/db");
const request = require("supertest");
const app = require("../src/app");

jest.mock("../src/db/db", () => ({
    prepare: jest.fn()
}));

describe("Metric CRUD", () => {
    it("should return avg salary by country", async () => {
        db.prepare.mockReturnValue({
            get: jest.fn().mockReturnValue({
                min: 10000,
                max: 50000,
                avg: 30000
            })
        });

        const res = await request(app).get("/metrics/country/India");
        expect(res.statusCode).toBe(200);
        expect(res.body.avg).toBe(30000);
    });
});