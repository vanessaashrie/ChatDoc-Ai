import { useState } from "react";
import UploadPage from "./pages/UploadPage";
import ChatPage from "./pages/ChatPage";

export default function App() {
  const [documentId, setDocumentId] = useState(null);
  const [fileName, setFileName] = useState("");

  const handleUploadSuccess = (docId, name) => {
    setDocumentId(docId);
    setFileName(name);
  };

  const handleReset = () => {
    setDocumentId(null);
    setFileName("");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {!documentId ? (
        <UploadPage onUploadSuccess={handleUploadSuccess} />
      ) : (
        <ChatPage
          documentId={documentId}
          fileName={fileName}
          onReset={handleReset}
        />
      )}
    </div>
  );
}