import mongoose, {Connection} from "mongoose";

export const connectMongoDb = async (uri: string, dbName: string): Promise<Connection> => {
  await mongoose.connect(uri, {dbName});
  return mongoose.connection;
};
