const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let mt5Data = {
    connected: false,
    balance: 0,
    equity: 0,
    symbol: "XAUUSD",
    price: 0,
    lastUpdate: null
};

app.get("/api/mt5/status", (req, res) => {
    res.json(mt5Data);
});

app.post("/api/mt5/update", (req, res) => {
    const token = req.headers["x-gh-token"];

    if (token !== process.env.GH_API_TOKEN) {
        return res.status(401).json({ success: false });
    }

    mt5Data = {
        ...mt5Data,
        ...req.body,
        connected: true,
        lastUpdate: new Date().toISOString()
    };

    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log("GoldHunter AI server running on port " + PORT);
});
