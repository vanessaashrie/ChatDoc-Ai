const { db } = require("../config/firebase");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { getEmbedding } = require("../services/embedding.service");
const { getTopKChunks } = require("../services/vector.service");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const chatWithDoc = async (req, res) => {
  try {
    const { question, documentId } = req.body;

    if (!question || !documentId)
      return res.status(400).json({ error: "Missing question or documentId" });

    // 1. Check document exists
    const docSnap = await db.collection("documents").doc(documentId).get();
    if (!docSnap.exists)
      return res.status(404).json({ error: "Document not found" });

    // 2. Fetch all chunks from subcollection
    const chunksSnap = await db
      .collection("documents")
      .doc(documentId)
      .collection("chunks")
      .get();

    if (chunksSnap.empty)
      return res.status(404).json({ error: "No chunks found for this document" });

    const chunks = chunksSnap.docs.map((doc) => ({
      text: doc.data().text,
      embedding: doc.data().embedding,
    }));

    // 3. Embed question
    const queryEmbedding = await getEmbedding(question);

    // 4. Get top 3 relevant chunks
    const topChunks = getTopKChunks(queryEmbedding, chunks, 3);
    const context = topChunks.map((c) => c.text).join("\n\n");

    console.log("🔍 TOP CHUNK SCORES:", topChunks.map((c) => c.score.toFixed(4)));

    // 5. Build prompt
    const prompt = `
You are an AI assistant. Answer ONLY using the context below.
If the answer is not in the context, say "I don't have enough information to answer that."

Context:
${context}

Question:
${question}

Answer:`;

    // 6. Gemini response
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const answer = result.response.text();

    return res.json({ answer, documentId });
  } catch (err) {
    console.error("🔥 Chat Error:", err);
    res.status(500).json({ error: "Chat failed", details: err.message });
  }
};

module.exports = { chatWithDoc };