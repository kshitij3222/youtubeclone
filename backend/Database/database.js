const dns = require("node:dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

require("dotenv").config();
const mongoose = require("mongoose");

mongoose
  .connect(
    `mongodb+srv://${process.env.DB_user}:${process.env.DB_password}@cluster0.getvyd3.mongodb.net/${process.env.DB_name}?retryWrites=true&w=majority&appName=Cluster0`
  )
  .then(() => console.log("Connected"))
  .catch((err) => console.log(err));