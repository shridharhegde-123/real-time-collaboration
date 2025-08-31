import React, { useState } from "react";

function App() {
  const [content, setContent] = useState("");

  const handleChange = (event) => {
    setContent(event.target.value);
  };

  return (
    <div style={{ display: "flex", height: "100vh", padding: 20, gap: 20 }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <h2>Editor 1</h2>
        <textarea
          style={{ flex: 1, fontSize: "16px", width: "100%" }}
          value={content}
          onChange={handleChange}
          placeholder="Type here..."
        />
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <h2>Editor 2</h2>
        <textarea
          style={{ flex: 1, fontSize: "16px", width: "100%" }}
          value={content}
          onChange={handleChange}
          placeholder="Mirrored editor..."
        />
      </div>
    </div>
  );
}

export default App;
