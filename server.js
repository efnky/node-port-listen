const express = require("express");

const app = express();
app.get("/", (_req, res) => res.send("node-port-listen — literal app.listen(4000)"));

app.listen(4000, () => console.log("listening on 4000"));
