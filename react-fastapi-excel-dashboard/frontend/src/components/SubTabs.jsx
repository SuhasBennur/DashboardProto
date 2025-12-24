import { useState } from "react";

export default function SubTabs({ tabs, children }) {
  const [active, setActive] = useState(tabs[0]);

  return (
    <div>
      <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            style={{
              padding: "8px 16px",
              background: active === tab ? "#8884d8" : "#ccc",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            {tab}
          </button>
        ))}
      </div>
      <div>
        {children[active]}
      </div>
    </div>
  );
}
