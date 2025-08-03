const express = require("express");

const { open } = require("sqlite");
const sqlite3 = require("sqlite3");
const path = require("path");
const app = express();

const dbpath = path.join(__dirname, "doctordetails.db");

let db = null;

const initializingdbserver = async () => {
  try {
    db = await open({ filename: dbpath, driver: sqlite3.Database });
    app.listen(3000, () => {
      console.log("server started http://localhost:3000");
    });
  } catch (e) {
    console.log(`DB error message ${e.message}`);
    process.exit(1);
  }
};

initializingdbserver();
app.get("/getdetails/", async (request, response) => {
  try {
    console.log(db);
    const getalldetails = await db.all("SELECT * FROM details;");
    response.send(getalldetails);
  } catch (e) {
    response.send(`some error occured ${e.message}`);
  }
});
