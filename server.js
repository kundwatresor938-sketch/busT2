
const express = require("express");
const fetch = require("node-fetch");
const app = express();
const PORT = 3000;

app.use(express.static("public"));

const API_KEY = "gB8eDbaxJMQN3Fe0voN8QFnsjoKsQGqZ";
app.get("/api/events", async (req, res) => {
    try {
        const response = await fetch(`https://api.calendalytic.com/events?country=RW&apikey=${API_KEY}`);
        const data = await response.json();
        res.json({ events: data.events || [] });
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch events" });
    }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));