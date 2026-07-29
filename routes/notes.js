const { MongoClient } = require("mongodb");
const express = require("express");
const router = express.Router();

// 自分の接続文字列に変更
const uri = "mongodb+srv://mencyan_db_user:sFfQbizfQ3DhFVtB@cluster0.nejjrbt.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri);

router.get("/", async function(req, res) {
  try {
    const database = client.db("notes");
    const notes = database.collection("notes");

    const query = { id: 1 };
    const note = await notes.findOne(query);

    res.json(note);
  } catch(err) {
    console.error(err);
    res.status(500).send(err);
  }
});

module.exports = router;