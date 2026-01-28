import { MongoClient } from 'mongodb';
export default async function handler(req, res) {
  const client = new MongoClient("mongodb+srv://parthfataniya2003:parth12345@cluster0.je69fkl.mongodb.net/?appName=Cluster0");
  await client.connect();
  const db = client.db("kill");
  await db.collection("tasks").insertOne(req.body);
  res.status(200).send("Saved!");
}