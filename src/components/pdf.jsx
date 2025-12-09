import React, { useState, useEffect } from "react";
import axios from "axios";

const PdfUpload = () => {
  const [file, setFile] = useState(null);
  // const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);

  // useEffect(() => {
  //   fetchChats();
  // }, []);

  // const fetchChats = async () => {
  //   const res = await axios.get("http://localhost:3000/data");
  //   setChats(res.data);
  // };

  // const handleFileChange = (e) => {
  //   setFile(e.target.files[0]);
  // };

  const handleUpload = async () => {
    if (!file) return alert("Please select a PDF file");

    const formData = new FormData();
    formData.append("pdf", file);
    // formData.append("text", message);

    try {
      await axios.post(`http://localhost:3000/upload-pdf`, formData, {
        // headers: { "Content-Type": "multipart/form-data" },
      });
      setFile(null);
      // setMessage("");
      // fetchChats();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-lg font-semibold mb-3">Upload PDF</h1>
      
      {/* <input
        type="text"
        placeholder="Add message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-2 mb-2 w-full"
      /> */}

      <input type="file" accept="application/pdf" onChange={(e)=>setFile(e.target.files[0])} />
      <button
        onClick={handleUpload}
        className="ml-2 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Upload
      </button>

      {/* <div className="mt-5">
        <h2 className="font-semibold text-lg">Chats & PDFs</h2>
        {chats.map((c) => (
          <div key={c._id} className="border p-2 mt-2 rounded">
            <p><strong>{c.sender}:</strong> {c.text}</p>
            {c.pdf && (
              <>
                <p><strong>PDF:</strong> {c.pdf.filename}</p>
                <p><strong>Parsed Text:</strong> {c.pdf.parsedText.substring(0, 200)}...</p>
              </>
            )}
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default PdfUpload;
