import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = 8080;

// ✅ Replace this with your real API key
const VF_API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwczovL2FwaS5teXZhbHVlZmlyc3QuY29tL3BzbXMiLCJzdWIiOiJlbnRyaXdhYXBpMSIsImV4cCI6MzMzODE3NDUyMX0.XudQWJOhuAABY1k4BXpNEEHrZJqg58JwF3GafwBTtBg";

// Middleware
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("✅ ValueFirst Proxy is running");
});

// Proxy endpoint
app.post("/send", async (req, res) => {
  try {
    const vfResponse = await fetch("https://api.myvaluefirst.com/psms", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${VF_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body),
    });

    const data = await vfResponse.text();
    res.status(vfResponse.status).send(data);
  } catch (error) {
    console.error("❌ Proxy Error:", error);
    res.status(500).json({ error: "Proxy request failed" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Proxy running on port ${PORT}`);
});
