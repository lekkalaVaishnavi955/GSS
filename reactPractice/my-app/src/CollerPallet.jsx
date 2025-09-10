import React, { useState } from "react";

function ColorPalette() {
  const [currentPalette, setCurrentPalette] = useState([]);
  const [savedPalettes, setSavedPalettes] = useState([]);


  function generateColors() {
    let newPalette = [];
    for (let i = 0; i < 5; i++) {
      newPalette.push(getRandomColor());
    }
    setCurrentPalette(newPalette);
  }

  function getRandomColor() {
    let chars = "ABCDEF0123456789";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += chars[Math.floor(Math.random() * 16)];
    }
    return color;
  }


  function savePalette() {
    if (currentPalette.length === 5) {
      setSavedPalettes([...savedPalettes, currentPalette]);
    }
  }


  function deletePalette(index) {
    const newPalettes = savedPalettes.filter((_, i) => i !== index);
    setSavedPalettes(newPalettes);
  }

  return (
    <div>
 
      <button id="generate" onMouseOver={generateColors}>
        Generate
      </button>

      <div id="current-palette" style={{ display: "flex", marginTop: "20px" }}>
        {currentPalette.map((color, i) => (
          <div
            key={i}
            className="color-block"
            style={{
              backgroundColor: color,
              width: "80px",
              height: "80px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
              fontWeight: "bold",
              margin: "5px",
              borderRadius: "6px"
            }}
          >
            {color}
          </div>
        ))}
      </div>
      {currentPalette.length > 0 && (
        <button id="save" onClick={savePalette} style={{ marginTop: "15px" }}>
          Save
        </button>
      )}
      <div id="saved-palettes" style={{ marginTop: "30px" }}>
        {savedPalettes.map((palette, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "15px"
            }}
          >
            {palette.map((color, j) => (
              <div
                key={j}
                className="color-block"
                style={{
                  backgroundColor: color,
                  width: "60px",
                  height: "60px",
                  margin: "5px",
                  borderRadius: "6px"
                }}
              ></div>
            ))}
            <button
              className="delete-palette-button"
              onClick={() => deletePalette(i)}
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ColorPalette;
