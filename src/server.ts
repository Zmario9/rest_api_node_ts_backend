import colors from "colors";
import swaggerUI from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import express from "express";
import router from "./router";

import db from "./config/db";
export async function connectDB() {
    await db.authenticate();
    db.sync();
    console.log(colors.green.bold("--------- ¡Conectado al servidor! ---------"));
}
connectDB();
const server = express();
server.use(express.json());
server.use("/api/products", router);
server.use("/docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));
export default server;