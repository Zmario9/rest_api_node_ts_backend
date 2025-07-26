import request from "supertest";
import server, { connectDB } from "../server";

beforeAll(async () => {
  await connectDB(); // Ejecuta la función connectDB antes de que se ejecuten las pruebas
});

describe("GET /api test", ()=>{
    it("should send back a json response", async ()=>{
        const res = await request(server).get("/api");
        expect(res.status).toBe(200);
        expect(res.headers['content-type']).toMatch(/json/);
        expect(res.body.msg).toBe("Desde API");
        
        expect(res.status).not.toBe(404);
        expect(res.body.msg).not.toBe("desde api");
    });

});