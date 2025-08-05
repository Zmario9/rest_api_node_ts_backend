import {exit} from "node:process";
import db from "../config/db";

const clearDB = async() => {
    try {
        await db.sync({force: true})
        //console.log("Datos eliminados");
        exit();
    } catch (err){
        //console.log(err);
        exit(1);
    }
}

if (process.argv[2] === "--clearDB") clearDB();

//console.log(process.argv);