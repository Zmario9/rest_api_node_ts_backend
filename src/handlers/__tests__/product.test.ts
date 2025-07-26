import request from "supertest";
import server from "../../server";

describe("POST hacia /api/products", () => {
    it("Should display validation errors", async () => {
        const response = await request(server).post("/api/products").send({
            name: "",
            price: 200
        });
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        // expect(response.body.errors).toHaveLength(8);
        expect(response.body.errors.length).toBeGreaterThan(0);

        expect(response.status).not.toBe(404);
        expect(response.body.errors.length).not.toBeGreaterThan(8);
    });

    it("Should validate that the price is greater than 0", async () => {
        const response = await request(server).post("/api/products").send({
            name: "Something",
            price: 0
        });
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(2);
        // expect(response.body.errors.length).toBeGreaterThan(0);

        expect(response.status).not.toBe(404);
        expect(response.body.errors.length).not.toBeGreaterThan(8);
    });
    it("Should create a new product", async () => {
        const response = await request(server).post("/api/products").send({
            name: "Mouse - Test4",
            price: "50",
            availability: true
        });
        expect(response.status).toEqual(201);
        expect(response.body).toHaveProperty("data");
        expect(response.status).not.toBe(404);
        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("errors");
    });

    it("Should valid if product exist", async () => {
        const response = await request(server).post("/api/products").send({
            name: "Mouse - Test4",
            price: "50",
            availability: true
        });
        expect(response.status).toBe(409);
        expect(response.body).toHaveProperty("error");
        // expect(response.body.errors).toHaveLength(8);
        expect(response.body.error.length).toBeGreaterThan(1);
        expect(response.body.error).toBe("Ya existe un producto con este nombre.");

        expect(response.status).not.toBe(200);
        // expect(response.body.errors.length).not.toBeGreaterThan(8);
    });
});

describe("GET hacia /api/products", () => {
    it("should check if api/products url exists", async () => {
        const response = await request(server).get("/api/products");
        expect(response.status).not.toBe(404);
    });
    it("GET a JSON response with products", async () => {
        const response = await request(server).get("/api/products");
        expect(response.status).toBe(200);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body).toHaveProperty("data");
        expect(response.body.data).toHaveLength(1);
        expect(response.status).not.toBe(404);
        expect(response.body).not.toHaveProperty("errors");
    });
});

describe("GET hacia /api/products/:id", () => {
    it("Should return a 404 response for a non-existent product", async () => {
        const productId = 2000;
        const response = await request(server).get(`/api/products/${productId}`);
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty("error");
        expect(response.body.error).toBe("Producto no encontrado.");
    });
    it("Should check a valid ID in the URL", async () => {
        const response = await request(server).get("/api/products/not-valid-url");
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("El ID debe ser sólo un número entero.");
    })
    it("Should return a product", async () => {
        const productId = 1;
        const response = await request(server).get(`/api/products/${productId}`);
        expect(response.status).toBe(200);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(400);
        expect(response.status).not.toBe(404);
        expect(response.body).not.toHaveProperty("errors");
    });
});

describe("PUT hacia /api/products/:id", () => {
    it("Should display validation error messages when updating a product", async () => {
        const response = await request(server).put("/api/products/1").send({});
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(5);
        expect(response.body.errors).toBeTruthy();

        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("data");
    });

    it("Should display validate that the price is greater than 0", async () => {
        const response = await request(server).put("/api/products/1").send({
            "name": "Monitor Curvo",
            "availability": true,
            "price": 0
        });
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toBeTruthy();
        expect(response.body.errors).toHaveLength(1);

        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("data");
    });

    it("Should check a valid ID in the URL", async () => {
        const response = await request(server).put("/api/products/not-a-valid-thing").send({
            "name": "Monitor Curvo",
            "availability": true,
            "price": 100
        });
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toBeTruthy();
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("El ID debe ser sólo un número entero.");

        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("data");
    });

    it("Should return a 404 response for a non-existent product", async () => {
        const id = 2000;
        const response = await request(server).put(`/api/products/${id}`).send({
            "name": "Monitor Curvo",
            "availability": true,
            "price": 300
        });
        expect(response.status).toBe(404);
        expect(response.body.error).toBe("Producto no encontrado.");

        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("data");
    });

    it("It should update an existing product with a valid id", async () => {
        const id = 1;
        const response = await request(server).put(`/api/products/${id}`).send({
            "name": "Monitor Curvo",
            "availability": false,
            "price": 200
        });
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(404);
        expect(response.body).not.toHaveProperty("errors");
    });
});

describe("PATCH hacia /api/products/:id", () => {
    it("Should return a 404 response for a non-existing product", async () => {
        const id = 2000;
        const response = await request(server).patch(`/api/products/${id}`);
        expect(response.status).toBe(404);
        expect(response.body.error).toBe("Producto no encontrado.");
        expect(response.status).not.toBe(200);
        expect(response.body).not.toHaveProperty("data");
    });

    it("Should return a product with it's changes", async () => {
        const id = 1;
        const response = await request(server).patch(`/api/products/${id}`);
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty("data");

        expect(response.status).not.toBe(404);
        expect(response.status).not.toBe(400);
        expect(response.body).not.toHaveProperty("errors");
    })
});

describe("DELETE hacia /api/products/:id", () => {
    it("Should check a valid ID", async () => {
        const response = await request(server).delete("/api/products/not-valid-id");
        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("errors");
        expect(response.body.errors).toHaveLength(1);
        expect(response.body.errors[0].msg).toBe("El ID debe ser sólo un número entero.");

        expect(response.status).not.toBe(200);
    });

    it("Should give me a 404 response if i put a id that doesn't exist", async () => {
        const id = 2000;
        const response = await request(server).delete(`/api/products/${id}`);
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty("error");
        expect(response.body.error).toBe("Producto no encontrado.");

        expect(response.status).not.toBe(200);
    });

    it("Should delete a product", async () => {
        const id = 1;
        const response = await request(server).delete(`/api/products/${id}`);
        expect(response.status).toBe(200);
        expect(response.body.data).toBe("Producto eliminado correctamente");

        expect(response.status).not.toBe(404);
        expect(response.status).not.toBe(400);
    });
});