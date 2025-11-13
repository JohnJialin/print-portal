import { useState } from 'react'
import './App.css'


function App() {
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // file select
  const handleFileChange = (e) => {
    setError("");
    setSuccess("");

    const selected = e.target.files[0];
    if (!selected) {
      setFile(null);
      return;
    }

    // file type
    const allowedTypes = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
    ];

    if (!allowedTypes.includes(selected.type)) {
      setError("Only PDF, JPG, PNG, DOC, DOCX files are supported.");
      setFile(null);
      return;
    }

    // file limit size：20MB
    if (selected.size > 20 * 1024 * 1024) {
      setError("File is too large. Max size: 20MB.");
      setFile(null);
      return;
    }

    setFile(selected);
  };

  // “Submit Print Job” logic（ API）
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!file) {
      setError("Please upload a file first.");
      return;
    }

    setIsSubmitting(true);

    try {
      // dummy “API”
      await new Promise((resolve) => setTimeout(resolve, 800));

      setSuccess("Print job submitted successfully! (demo mode)");
      setFile(null);
      setNotes("");
    } catch (err) {
      setError("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePreview = () => {
    if (!file) {
      setError("Upload a file before previewing.");
      return;
    }

    setError("");
    setSuccess("");

    const fileUrl = URL.createObjectURL(file);
    window.open(fileUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="container">
      <h1 className="title">Print Job Portal</h1>
      <p className="subtitle">
        A lightweight React demo for file upload & print submission.
      </p>

      <div className="layout">
        {/* 左侧：文件上传区域 */}
        <div className="card">
          <h2>1. Upload File</h2>
          <label className="upload-box">
            <input type="file" className="file-input" onChange={handleFileChange} />
            <span>Click to choose a file (PDF / DOC / JPG / PNG)</span>
          </label>

          {file && (
            <div className="file-info">
              <p><strong>File:</strong> {file.name}</p>
              <p>{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          )}
        </div>

        {}
        <div className="card">
          <h2>2. Print Details</h2>
          <form onSubmit={handleSubmit}>
            <textarea
              className="notes-box"
              placeholder="Notes (e.g. double-sided, color, 10 copies…) "
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            {error && <div className="error-box">{error}</div>}
            {success && <div className="success-box">{success}</div>}

            <div className="button-row">
              <button type="button" className="btn ghost" onClick={handlePreview}>
                Preview
              </button>
              <button type="submit" className="btn primary" disabled={isSubmitting}>
                {isSubmitting ? "Submitting…" : "Submit Print Job"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <footer className="footer">
        Built by John Cao · React demo for a PHP-based print system
      </footer>
    </div>
  );
}

export default App;

