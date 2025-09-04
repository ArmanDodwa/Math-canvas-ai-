import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios'

const Response =  {
  expr: String,
  result: String,
  assign: Boolean,
}


const Home = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeColor, setStrokeColor] = useState('white');
  const [reset, setReset] = useState(false)
  const [result, setResult] = useState({ expression: '', answer: '' })
  const [dicOfVars, setDicOfVars] = useState('')

  useEffect(()=>{
    if(reset){
      resetCanavs();
      setReset(false)
    }
  },[reset]);



  useEffect(() => {
    const canvas = canvasRef.current;

    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Set canvas size to fit the screen
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Set drawing styles
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 3;
        // ctx.strokeStyle = 'red'; // Default stroke color
        canvas.style.background = 'black'; // Default background color
      }
    }
  }, []);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.beginPath();
        ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
        setIsDrawing(true);
      }
    }
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const draw = (e) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = strokeColor;
        ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
        ctx.stroke();
      }
    }
  };

  const sendData = async()=>{
    const canvas = canvasRef.current;

    if(canvas){
      const Response = await axios.post()

      // Image: canvas.toDataURL('img/png')

    }
    const Response = await Response.data;
    console.log(Response)
  }


  const resetCanavs = () =>{
    const canvas = canvasRef.current;
    if(canvas){
      const ctx = canvas.getContext('2d');
      if(ctx){
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  }

  return (
      <>
        <div className='absolute top-2 left-2 z-10 p-2 bg-white rounded'>
          <label className='text-black font-medium '>
            Choose Color:{' '}
            <input
              type='color'
              value={strokeColor}
              onChange={(e) => setStrokeColor(e.target.value)}
            />
          </label>
        </div>

        <div className='absolute top-20 left-5 space-x-3 z-20'>
        <button
          onClick={() => setReset(true)}
          className='px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:ring-2 focus:ring-red-400'
        >
          Reset Canvas
        </button>
        <button
          onClick={sendData}
          className='px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:ring-2 focus:ring-blue-400'
        >
          Send Data
        </button>
      </div>
    
        <canvas
          ref={canvasRef}
          id='canvas'
          className='absolute top-0 left-0 w-full h-full'
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseOut={stopDrawing}
          onMouseMove={draw}
        />
      </>
    );
    
};

export default Home;
