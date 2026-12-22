const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/status", (req, res) => {
    res.json({
        status: "success",
        message: "Docker Node.js berhasil berjalan!",
        version: "v1",
        runtime: "Node.js",
        port: PORT
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server berjalan di port ${PORT}`);
})