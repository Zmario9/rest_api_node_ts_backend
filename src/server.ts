import colors from "colors";
import cors, { CorsOptions } from "cors";
import morgan from "morgan";
import swaggerUI from "swagger-ui-express";
import swaggerSpec, { swaggerUiOptions} from "./config/swagger";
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
const corsOptions: CorsOptions = {
    origin: function(origin, callback){
        console.log(origin);
        if(origin === process.env.FRONTEND_URL) {
            console.log("Permitir");
            callback(null, true);
            return;
        }
        callback(new Error("CORS denegado."));
        console.log("Denegar");
    }
}
server.use(cors(corsOptions));
server.use(express.json());
server.use(morgan("dev"));
server.use("/api/products", router);
server.use("/docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec, swaggerUiOptions));
export default server;