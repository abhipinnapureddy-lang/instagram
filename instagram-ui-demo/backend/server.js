
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;
const configuredOrigins = process.env.FRONTEND_ORIGINS
  ? process.env.FRONTEND_ORIGINS.split(",").map(origin => origin.trim())
  : ["http://localhost:5173", "http://127.0.0.1:5173"];

app.use(cors({
  origin: configuredOrigins
}));

app.use(express.json({ limit: "10kb" }));

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "healthy"
  });
});

app.post("/api/demo-login", (req, res) => {
  const { username, syntheticTestPassword, source } = req.body;
  const normalizedUsername = typeof username === "string" ? username.trim() : "";
  const normalizedSyntheticPassword =
    typeof syntheticTestPassword === "string" ? syntheticTestPassword : "";

  console.log("[SCREEN 1] Received synthetic test data:", {
    username: normalizedUsername,
    syntheticTestPassword: normalizedSyntheticPassword,
    source: typeof source === "string" ? source : ""
  });

  if (
    normalizedUsername.length === 0 ||
    normalizedSyntheticPassword.length === 0 ||
    source !== "login_screen"
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a synthetic test username and password."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Demo login accepted."
  });
});

app.post("/api/demo-verify", (req, res) => {
  const { source, testLabel } = req.body;
  const normalizedTestLabel =
    typeof testLabel === "string" ? testLabel.trim() : "";

  console.log("[SCREEN 2] Received submitted data:");
  console.log({
    source: typeof source === "string" ? source : "",
    testLabel: normalizedTestLabel
  });

  if (
    source !== "verification_screen" ||
    normalizedTestLabel.length === 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Enter a synthetic test label."
    });
  }

  return res.status(200).json({
    success: true,
    message: "Synthetic demo verification successful!"
  });
});

app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && "body" in error) {
    console.log(`[${req.method} ${req.path}] invalid JSON body`);
    return res.status(400).json({
      success: false,
      message: "Request body must contain valid JSON."
    });
  }

  return next(error);
});

app.use((error, req, res, next) => {
  console.error("[SERVER ERROR]", error.message);
  res.status(500).json({
    success: false,
    message: "An unexpected server error occurred."
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Demo backend running on port ${PORT}`);
});
