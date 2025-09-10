import React from 'react'
import { useRef , useEffect , useLayoutEffect ,useState} from 'react';
function Effects() {

  const boxRef = useRef();
  const [widthEffect, setWidthEffect] = useState(0);
  const [widthLayout, setWidthLayout] = useState(0);

useEffect(() => {
  // Changing style after painting → flicker may happen
 console.log("useEffect")
}, []);

useLayoutEffect(() => {
  // Changing style before painting → no flicker
  console.log("useLayOuteffect")
}, [])

  return (
    <div>
      <div ref={boxRef} style={{ width: '50%', height: '50px', background: 'lightblue' }}></div>
      <p>Width from useEffect: {widthEffect}px</p>
      <p>Width from useLayoutEffect: {widthLayout}px</p>
    </div>
  );
}


export default Effects;