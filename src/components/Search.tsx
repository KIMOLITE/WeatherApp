import React from 'react'

function Search({ onSearchInput, getWeather }: {
  onSearchInput: (event: React.ChangeEvent<HTMLInputElement>) => void,
  getWeather: () => void
}) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") getWeather()
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <label style={{ fontSize: "15px", fontWeight: 500 }}>Search:</label>
      <input
        type="text"
        placeholder="Enter a city"
        onChange={onSearchInput}
        onKeyDown={handleKeyDown}
        style={{
          padding: "8px 14px",
          fontSize: "15px",
          borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.3)",
          background: "rgba(255,255,255,0.15)",
          color: "white",
          outline: "none",
          backdropFilter: "blur(6px)",
          width: "220px",
        }}
      />
      <button
        onClick={getWeather}
        style={{
          padding: "8px 20px",
          fontSize: "15px",
          borderRadius: "8px",
          background: "#1451d4",
          color: "white",
          border: "none",
          cursor: "pointer",
          fontWeight: 500,
        }}
      >
        Search
      </button>
    </div>
  )
}

export default Search