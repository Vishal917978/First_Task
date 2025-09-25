import { useState } from "react";
import Child from "./Child";

function Parent() {
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");

  const handleUpdate = () => {
    setMessage(input);
    setInput("");
  };

  return (
    <div className="space-y-4">
      {/* Input field + button */}
      <div className="flex space-x-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
        />
        <button
          onClick={handleUpdate}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Update
        </button>
      </div>

      {/* Child Component */}
      <Child message={message} />
    </div>
  );
}

export default Parent;
