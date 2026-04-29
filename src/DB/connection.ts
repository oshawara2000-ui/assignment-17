import { connect } from "mongoose";
import { DB_URL } from "../config/config.service.js";

export async function testdbconnection() {
    try {
          await connect(DB_URL);
          console.log("db connected");
          
    } catch (error) {
        console.log("db connection failed",error);
        
    }
}