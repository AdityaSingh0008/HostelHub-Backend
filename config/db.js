const mongoose = require("mongoose");
const dns = require("dns");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    if (err.message.includes("querySrv") || err.message.includes("ECONNREFUSED")) {
      console.log("DNS resolution failed. Retrying connection with public DNS servers (8.8.8.8, 1.1.1.1)...");
      try {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB connected (via public DNS): ${conn.connection.host}`);
        return;
      } catch (retryErr) {
        console.error(`MongoDB connection error (retry failed): ${retryErr.message}`);
      }
    } else {
      console.error(`MongoDB connection error: ${err.message}`);
    }
    process.exit(1);
  }
};

module.exports = connectDB;
