const splitTextIntoChunks = (text) => {
  if (!text || typeof text !== "string") return [];

  const cleanText = text.replace(/\s+/g, " ").trim();
  const chunkSize = 1000;
  const overlap = 200;
  const chunks = [];
  let start = 0;

  while (start < cleanText.length) {
    const end = Math.min(start + chunkSize, cleanText.length);
    const chunk = cleanText.slice(start, end);
    if (chunk.length > 20) chunks.push(chunk);
    start += chunkSize - overlap;
  }

  return chunks;
};

module.exports = { splitTextIntoChunks };