const { extractTextFromPDF } = require("../services/pdf.service");
const { splitTextIntoChunks } = require("../services/chunk.service");
const { getEmbedding } = require("../services/embedding.service");
const { db } = require("../config/firebase");

const uploadPDF = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "No file uploaded" });

    console.log("📄 FILE RECEIVED:", file.originalname);

    // 1. Extract text
    const text = await extractTextFromPDF(file.buffer);
    if (!text || text.trim().length === 0)
      return res.status(400).json({ error: "No text extracted from PDF" });

    console.log("📄 TEXT LENGTH:", text.length);

    // 2. Chunk text
    const chunks = splitTextIntoChunks(text);
    if (!chunks.length)
      return res.status(400).json({ error: "Chunking failed" });

    console.log("🧩 CHUNKS COUNT:", chunks.length);

    // 3. Save document metadata
    const docRef = await db.collection("documents").add({
      fileName: file.originalname,
      textLength: text.length,
      totalChunks: chunks.length,
      createdAt: new Date(),
    });

    const documentId = docRef.id;
    console.log("📁 DOCUMENT ID:", documentId);

    // 4. Embed each chunk and save to subcollection
    let savedCount = 0;

    for (let i = 0; i < chunks.length; i++) {
      try {
        const embedding = await getEmbedding(chunks[i]);

        await db
          .collection("documents")
          .doc(documentId)
          .collection("chunks")
          .add({
            text: chunks[i],
            embedding,
            index: i,
          });

        savedCount++;
        console.log(`✅ Chunk ${i + 1}/${chunks.length} saved`);
      } catch (err) {
        console.error(`❌ Chunk ${i} failed:`, err.message);
      }
    }

    console.log("🧠 CHUNKS SAVED:", savedCount);

    return res.status(200).json({
      message: "PDF processed successfully 🚀",
      documentId,
      fileName: file.originalname,
      totalChunks: chunks.length,
      savedChunks: savedCount,
    });
  } catch (err) {
    console.error("🔥 Upload Error:", err);
    return res.status(500).json({ error: "Upload failed", details: err.message });
  }
};

module.exports = { uploadPDF };