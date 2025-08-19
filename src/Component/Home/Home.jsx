/* eslint-disable no-sequences */
import React, {useEffect, useState} from 'react'

export default function Home() {
const [val1,setVal1] = useState('Teks Academy');
const [val2,setVal2] = useState(2010);
const [val3,setVal3] = useState(50000);
const [val4,setVal4] = useState('Teks Academy');
const [val5,setVal5] = useState(2010);
const [val6,setVal6] = useState(50000);
const [val7,setVal7] = useState('Teks Academy');
const [val8,setVal8] = useState(2010);
const [val9, setVal9] = useState(50000);
const [val10,setVal10] = useState(0);
const [val11,setVal11] = useState(0);
const [val12,setVal12] = useState(0);
useEffect(() => {
  setTimeout(() => {
    setVal11(() => val10 ** 2 )
  }, [val10]);
})
useEffect(() => {
  setTimeout(() => {
    setVal12(() => val12 + 1 )
  }, 1000);
})
    return (
      <div className="text-center">
        <h1 className="bg-primary text-white p-2 fs-1 text-center">
          The Institute Names is {val1}, it has been started at {val2}, it
          trained more than {val3} students
        </h1>
        <button
          className="btn btn-primary p-2 m-3"
          onClick={() => (setVal1("Kapil IT"), setVal2(2005), setVal3(1000000))}
        >
          Kapil IT
        </button>
        <h1 className="bg-secondary text-white p-2 fs-1 text-center">
          The Institute Names is {val4}, it has been started at {val5}, it
          trained more than {val6} students
        </h1>
        <button
          className="btn btn-secondary p-2 m-3"
          onClick={() => (setVal4("Coursera"), setVal5(2014), setVal6(100000))}
        >
          Coursera
        </button>
        <h1 className="bg-danger text-white p-2 fs-1 text-center">
          The Institute Names is {val7}, it has been started at {val8}, it
          trained more than {val9} students
        </h1>
        <button
          className="btn btn-danger p-2 m-3"
          onClick={() => (setVal7("Udemy"), setVal8(2022), setVal9(100000))}
        >
          Udemy
        </button>
        <h1 className="bg-info text-white p-2 fs-1 text-center">
          I have Rendered This Function {val10} times
        </h1>
        <h1 className="bg-info text-white p-2 fs-1 text-center">
          Val10 : {val10}
        </h1>
        <button
          className="btn btn-success p-2 m-3"
          onClick={() => setVal10((v) => v + 1)}
        >
          Add
        </button>
        <h1 className="bg-info text-white p-2 fs-1 text-center">
          After Formula sq : {val11}
        </h1>
        <h1 className="bg-dark text-white p-2 fs-1 text-center">
          I have Rendered This Function {val12} times
        </h1>
      </div>
    );
}
