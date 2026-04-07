import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import { uploadResume } from "../services/api";

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const onDrop = (acceptedFiles) => {
    setFile(acceptedFiles[0]);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"]
    }
  });

  const handleUpload = async () => {
    if (!file) return alert("Select file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const data = await uploadResume(formData);

      console.log("Response:", data);

      setResult(data.analysis || "No analysis available");

    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Upload or analysis failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen flex flex-col items-center">
      
      <div
        {...getRootProps()}
        className="bg-white p-8 border-2 border-dashed rounded-xl cursor-pointer w-96 text-center"
      >
        <input {...getInputProps()} />
        <p>Drag & drop resume here or click to upload</p>
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Supported formats: PDF, DOC, DOCX (PDF recommended)
      </p>

      {file && (
        <p className="mt-3 text-sm text-gray-700">
          Selected: {file.name}
        </p>
      )}

      <button
        onClick={handleUpload}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

      {result && (
        <div className="mt-6 bg-white p-6 rounded shadow w-full max-w-2xl">
          <h2 className="font-bold mb-2">AI Suggestions</h2>
          <pre className="whitespace-pre-wrap text-sm">{result}</pre>
        </div>
      )}
    </div>
  );
};

export default UploadResume;