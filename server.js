import "dotenv/config";
import app from "./app.js";
import ai from "./config/ai.js";

const PORT = process.env.PORT || 3000;

if (!ai.apiKey) {
  console.error("Missing GROQ_API_KEY. Set it in your environment variables.");
  process.exit(1);
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`TextSphere API running on port ${PORT}`);
});