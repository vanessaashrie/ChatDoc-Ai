// Firebase Storage removed (Spark plan limitation)
// File is processed in-memory via multer buffer
const uploadPDFToFirebase = async (file) => {
  return {
    fileName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
  };
};

module.exports = { uploadPDFToFirebase };