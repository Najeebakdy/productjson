import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Card } from 'react-bootstrap'
import Homee from './assets/component/Homee'
import Carddis from './assets/component/Carddis'
import { Route, Router, Routes } from 'react-router-dom'
import Details from './assets/component/Details'
import Navv from './assets/component/Navv'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <Homee/> */}
     {/* <Carddis/> */}
     {/* <Details/> */}
     {/* <Head/> */}
     <Navv/> 
     <Routes>
       <Route path="/" element={<Homee/>} />
       <Route path="/view/:id" element={<Details />} />
     </Routes>
     

    </>
  )
}

export default App
