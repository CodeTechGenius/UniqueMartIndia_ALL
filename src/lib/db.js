import { MongoClient } from 'mongodb';

const uri = "mongodb+srv://codetechgeniussoft:Codetech%402023@supercraft.yjkgimo.mongodb.net"; // change if using Atlas or another host
const client = new MongoClient(uri);

let db;

export async function connectDB() {
    if (!db) {
        await client.connect();
        db = client.db("uniquemart"); // your DB name
        console.log("✅ Connected to MongoDB");
    }
    return db;
}
