import React from 'react'
import {BrowserRouter, Route, RouterProvider, Routes} from 'react-router-dom'
import Home from './page/Home'



const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element = {<Home/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
    
  )
}

export default App