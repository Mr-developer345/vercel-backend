import mongoose from "mongoose";
import dns from "dns";

dns.setServers([
  "1.1.1.1",
  "8.8.8.8"
]);

export const dbConnect = () => {
  mongoose.connect(process.env.MONGO_URI, {
    dbName: "Restaurant",
  })
  .then(() => {
    console.log("Connected to database successfully!");
  })
  .catch((err) => {
    console.log("Error connecting to database:", err.message);
  });
};