import { useState } from "react";

function LiveInput() {
  const [text, setText] = useState("");

  return (
    <div>
      <input 
        type="text"
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..." 
      />

      <h3>You typed: {text}</h3>
    </div>
  );
}

export default LiveInput;
