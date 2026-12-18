// Must be the first import so that .env is loaded before any module reads process.env
import "dotenv/config";
import app from "./app.js";
import ai from "./config/ai.js";

const PORT = process.env.PORT || 3000;

if (!ai.apiKey) {
  console.error("Missing GROQ_API_KEY. Set it in your .env file before starting the server.");
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`TextSphere API running on http://localhost:${PORT}`);
});
