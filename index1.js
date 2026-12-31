const express = require("express");
const app = express();
const PORT = 4000;
const studentRoute = require("./ROUTES/studentRoute");
app.use(express.json());
app.use("/student", studentRoute);

app.get("/", (req, res) => {
  res.send("hello world !!!");
});
app.listen(PORT, () => {
  console.log("server is runnning with http://localhost:" + PORT);
});
