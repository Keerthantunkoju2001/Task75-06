/* eslint-disable no-sequences */
import React, {useEffect, useState,useRef } from 'react'

export default function About() {
const inpEl = useRef();
const [val, setVal] = useState("");
const focusinp = () => {
    inpEl.current.focus();
}
const val1 = useRef(0);
useEffect(() => {
    val1.current = val1.current + 1;
})
const [cval,setCval] = useState("");
const prevInpVal = useRef("");
useEffect(() => {
    prevInpVal.current = cval;
},[cval])
  return (
    <div>
      <h1>Current Value: {cval}</h1>
      <h1>Previous Value: {prevInpVal.current}</h1>
      <input
        className="m-1 p-1 rounded border-dark"
        type="text"
        ref={inpEl}
        value={cval}
        onChange={(r) => setCval(r.target.value)}
          />
          <br />
      <input
        className="m-1 p-1 rounded border-dark"
        type="text"
        ref={inpEl}
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      <br />
      <button className="btn btn-secondary m-2 p-2" onClick={focusinp}>
          Focus Input
      </button>
      <h1>Render Count : {val1.current}</h1>
      
    </div>
  );
}
