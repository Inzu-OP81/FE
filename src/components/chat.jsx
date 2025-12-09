import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";


const Chat = () => {
  const [message, setMessage] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [type, setType] = useState("Technical");

  const [interviewStarted, setInterviewStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedTime, setSelectedTime] = useState("");
  const [rating, setRating] = useState("");

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  const timerRef = useRef(null);

  const fetchMessages = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3000/data");
      setMessage(res.data);
    } catch (err) {
      console.log(err);
    }
  }, []);

  useEffect(() => {
    fetchMessages();
    inputRef.current?.focus();
  }, [fetchMessages]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  useEffect(() => {
    if (interviewStarted && timeLeft > 0) {
      timerRef.current = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (interviewStarted && timeLeft === 0) {
      endInterview();
    }
    return () => clearTimeout(timerRef.current);
  }, [timeLeft, interviewStarted]);

  const startInterview = () => {
    if (!selectedTime) return alert("Please select time!");
    setInterviewStarted(true);
    setTimeLeft(selectedTime * 60); 
    setRating("");
    setMessage([]);
  };

  const endInterview = async () => {
    clearTimeout(timerRef.current);
    setInterviewStarted(false);
    try {
      const res = await axios.post("http://localhost:3000/ai/rate",{rating : "Please rate the candidate's performance based on the conversation."});
      console.log(res.data.reply)
      setRating(res.data.reply);
    } catch (err) {
      console.error("Error fetching rating:", err);
      setRating("Couldn't fetch rating. Try again.");
    }
  };

  const handleSend = useCallback(
    async (e) => {
      e.preventDefault();
      if (!input.trim() || !interviewStarted) {
        if (!interviewStarted) alert("Start the interview first!");
        return;
      }

      const userText = input;
      setInput("");

      try {
        await axios.post("http://localhost:3000/data", {
          sender: "user",
          text: userText,
        });
        const aiRes = await axios.post("http://localhost:3000/ai", {
          prompt: userText,
          type: type,
        });

        const botReply = aiRes.data.reply;

        await axios.post("http://localhost:3000/data", {
          sender: "bot",
          text: botReply,
        });
        fetchMessages();
      } catch (err) {
        console.error("AI Error:", err);
      }
    },
    [input, fetchMessages, interviewStarted, type]
  );

  // ✏️ Edit
  const handleEdit = (msg) => {
    setEditIndex(msg._id);
    setInput(msg.text);
    inputRef.current?.focus();
  };

  const saveEdit = useCallback(async () => {
    await axios.put(`http://localhost:3000/data/${editIndex}`, {
      sender: "user",
      text: input,
    });
    setEditIndex(null);
    setInput("");
    fetchMessages();
  }, [editIndex, input, fetchMessages]);

  // 🗑️ Delete
  const handleDelete = useCallback(
    async (id) => {
      await axios.delete(`http://localhost:3000/data/${id}`);
      fetchMessages();
    },
    [fetchMessages]
  );

  return (
    <div className="flex flex-col items-center p-4">
      <h1 className="text-lg font-semibold mb-3">💬 AI Interview Chat</h1>

      <div className="flex gap-4 mb-4">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border rounded p-1"
        >
          <option value="Technical">Technical</option>
          <option value="Behaviour">Behaviour</option>
          <option value="General">General</option>
        </select>

        <select
          value={selectedTime}
          onChange={(e) => setSelectedTime(Number(e.target.value))}
          className="border rounded p-1"
        >
          <option value="">Select Time</option>
          <option value="5">5 min</option>
          <option value="10">10 min</option>
        </select>

        {!interviewStarted ? (
          <button
            onClick={startInterview}
            className="px-4 py-1 bg-green-500 text-white rounded"
          >
            Start Interview
          </button>
        ) : (
          <button
            onClick={endInterview}
            className="px-4 py-1 bg-red-500 text-white rounded"
          >
            End Early
          </button>
        )}
      </div>

      {/* Timer */}
      {interviewStarted && (
        <p className="text-blue-600 mb-3 font-semibold">
          Time Left: {Math.floor(timeLeft / 60) }: {String(timeLeft / 60).padStart(2,"0")}
        </p>
      )}

      {/* Chat Box */}
      <div className="h-[60vh] w-[60vw] bg-gray-100 rounded-lg overflow-y-scroll p-4 mb-3">
        {message.map((msg, i) => (
          <div key={i} className="relative group">
            <div
              className={`flex ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              } p-2`}
            >
              <div
                className={`px-4 py-2 rounded-lg ${
                  msg.sender === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-white text-black shadow max-w-[500px]"
                }`}
              >
                {msg.text}
              </div>
            </div>

            {msg.sender === "user" && (
              <div className="absolute right-2 top-1 hidden group-hover:flex gap-2 text-sm">
                <button
                  onClick={() => handleEdit(msg)}
                  className="text-yellow-500"
                >
                  ✏️
                </button>
                <button
                  onClick={() => handleDelete(msg._id)}
                  className="text-red-500"
                >
                  🗑️
                </button>
              </div>
            )}
          </div>
        ))}
        <div ref={chatEndRef}></div>
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          ref={inputRef}
          type="text"
          className="border-2 border-gray-300 rounded-lg p-2 w-[40vw]"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && (editIndex ? saveEdit() : handleSend(e))
          }
        />

        {editIndex === null ? (
          <button
            onClick={handleSend}
            className="px-5 bg-amber-300 text-black rounded"
          >
            Send
          </button>
        ) : (
          <button
            onClick={saveEdit}
            className="px-5 bg-green-400 text-black rounded"
          >
            Save
          </button>
        )}
      </div>
      {/* <div>
        <VoiceText></VoiceText>
      </div> */}

      {/* ⭐ Rating Display */}
      {rating && (
        <div className="mt-5 bg-green-100 p-3 rounded-lg w-[40vw] text-center">
          <h2 className="font-semibold text-lg">🏆 Final Rating</h2>
          <p className="mt-2 text-gray-700">{rating}</p>
        </div>
      )}
    </div>
  );
};

export default Chat;
