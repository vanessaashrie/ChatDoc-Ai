const pdf = require("pdf-parse");

const extractTextFromPDF = async (buffer) => {
  try {
    if (!buffer) throw new Error("No PDF buffer received");
    const data = await pdf(buffer);
    return data.text;
  } catch (err) {
    console.error("PDF extraction error:", err);
    throw new Error("Failed to extract PDF text");
  }
};

module.exports = { extractTextFromPDF };