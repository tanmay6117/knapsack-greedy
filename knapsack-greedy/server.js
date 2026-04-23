const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const knapsackRoutes = require("./routes/knapsackRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

app.use("/api", knapsackRoutes);

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});