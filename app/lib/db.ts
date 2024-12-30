import { MongoClient } from "mongodb";
import Config from "@/app/lib/config";

const options = {};

const client = new MongoClient(Config.MONGO_URI, options);
const clientPromise = client.connect();

async function getDb() {
  return (await clientPromise).db(Config.MONGO_DB);
}

export default getDb;