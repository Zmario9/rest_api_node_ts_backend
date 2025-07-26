import colors from "colors";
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
server.use("/api", (req, res) => {
    res.json({ msg: "Desde API" });
});
export default server;