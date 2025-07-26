import 'reflect-metadata'; 
import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
dotenv.config()
const db = new Sequelize(process.env.SERVER_CONNECTION_URI!,{
    models: [
        __dirname + "/../models/**/*.ts"
    ],
    logging: false
});

export default db;