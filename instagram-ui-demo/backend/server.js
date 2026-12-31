const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// This demo API handles no passwords, real account identifiers, or OTPs.
app.use(cors());
app.use(express.json({ limit: "10kb" }));

app.get("/health", (req, res) => {
  res.status(200).json({ success: true, service: "AuthLab demo API", status: "healthy" });
});

app.post("/api/demo-start", (req, res) => {
  const demoName = typeof req.body?.demoName === "string" ? req.body.demoName.trim() : "";
  if (!demoName || demoName.length > 40) {
    return res.status(400).json({ success: false, message: "Enter a synthetic demo name (1–40 characters)." });
  }

  console.log("[AuthLab] Demo flow started for a synthetic display name.");
  return res.status(200).json({ success: true, message: "Demo flow started." });
});

app.post("/api/demo-complete", (req, res) => {
  if (req.body?.completed !== true) {
    return res.status(400).json({ success: false, message: "Invalid demo completion request." });
  }

  console.log("[AuthLab] Demo flow completed. No credentials or verification codes were received.");
  return res.status(200).json({ success: true, message: "AuthLab simulation completed successfully!" });
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ success: false, message: "Request body must contain valid JSON." });
  }
  console.error("[AuthLab server error]", error.message);
  return res.status(500).json({ success: false, message: "An unexpected server error occurred." });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`AuthLab demo API running on port ${PORT}`);
});
