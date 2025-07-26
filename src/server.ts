import colors from "colors";
import express from "express";
import router from "./router";

import db from "./config/db";
export async function connectDB(){
    try {
        await db.authenticate();
        db.sync();
        console.log(colors.green.bold("--------- ¡Conectado al servidor! ---------"));
    } catch (error){
        console.log(error);
        console.log(colors.red.bold("No se pudo conectar con el servidor por un error: "+error));
    }
}
connectDB();
const server = express();
server.use(express.json());
server.use("/api/products", router);
server.use("/api", (req, res)=>{
    res.json({msg: "Desde API"});
});
export default server;