import React, { useState } from "react";

function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);

  const toggleStyle = {
    width: "60px",
    height: "30px",
    background: isOn ? "green" : "gray",
    borderRadius: "30px",
    position: "relative",
    cursor: "pointer",
    transition: "background 0.3s"
  };

  const circleStyle = {
    width: "26px",
    height: "26px",
    background: "white",
    borderRadius: "50%",
    position: "absolute",
    top: "2px",
    left: isOn ? "32px" : "2px",
    transition: "left 0.3s"
  };

  return (
    <div style={toggleStyle} onClick={() => setIsOn(!isOn)}>
      <div style={circleStyle}></div>
    </div>
  );
}

export default ToggleSwitch;
