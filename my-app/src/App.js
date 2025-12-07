import React, { useState } from "react";

function App() {
  
  const [count, setCount] = useState(0);


  const [show, setShow] = useState(true);

  
  const [text, setText] = useState("");


  const [items, setItems] = useState(["Apple", "Banana"]);
  const [newItem, setNewItem] = useState("");

  const addItem = () => {
    if (newItem.trim() !== "") {
      setItems([...items, newItem]);
      setNewItem("");
    }
  };


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (email === "" || password === "") {
      setError("Both fields are required!");
    } else {
      setError("");
      alert("Login Successful!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      
    
      <h1>Welcome to React Learning!</h1>

      <hr />

  
      <h2>This is the Header</h2>
      <h4>This is the Footer</h4>

      <hr />

    
      <h2>Hello ,It's me Umaima gull!</h2>

      <hr />

      
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <hr />

  
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} Text
      </button>
      {show && <p>This is some sample text.</p>}

      <hr />

    
      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
      />
      <h3>You typed: {text}</h3>

      <hr />

      
      <ul>
        {["Apple", "Banana", "Orange"].map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>

      <hr />

      
      <input
        type="text"
        value={newItem}
        placeholder="Add fruit..."
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button onClick={addItem}>Add</button>

      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <hr />

    
      <h2>Login Form</h2>
      <input
        type="text"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />
      <button onClick={handleSubmit}>Login</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

    </div>
  );
}

export default App;
