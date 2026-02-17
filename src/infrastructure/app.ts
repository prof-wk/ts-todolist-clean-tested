import dotenv from "dotenv";
import {initializeApp} from "./express";
import {connectMongoDb} from "./mongoose";

dotenv.config();

const {
  PORT = 12345,
  MONGO_REMOTE_URL = "mongodb://localhost:27017",
  MONGO_DBNAME = "todos",
} = process.env;

connectMongoDb(MONGO_REMOTE_URL, MONGO_DBNAME)
  .then(() => {
    console.log("MongoDB Connected!");
    initializeApp(PORT);
  })
  .catch(err => console.error(err));
