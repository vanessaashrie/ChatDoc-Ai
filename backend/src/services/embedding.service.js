const axios = require("axios");

const getEmbedding = async (text) => {
  try {
    if (!text || typeof text !== "string" || !text.trim()) return [];

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-embedding-001:embedContent?key=${process.env.GEMINI_API_KEY}`,
      {
        model: "models/gemini-embedding-001",
        content: {
          parts: [{ text }],
        },
      }
    );

    return response.data.embedding.values;
  } catch (err) {
    console.error("❌ Embedding error FULL:", err.response?.data || err.message);
    throw new Error(`Embedding failed: ${err.message}`);
  }
};

module.exports = { getEmbedding };