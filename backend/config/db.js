
const mongoose = require("mongoose");

const connectDB = async () => {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing");
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
        dbName: "careertrack"
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    mongoose.connection.on("error", (err) => {
        console.error("MongoDB runtime error:", err.name);
    });

    mongoose.connection.on("disconnected", () => {
        console.warn("MongoDB disconnected");
    });

    return conn;
};

module.exports = connectDB;
