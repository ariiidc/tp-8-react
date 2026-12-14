import { useState } from 'react'
import './App.css'
import EmpleadoList from './Components/EmpleadoList'

function App() {

  return (
    <>
    <main>
      <h1 className='text-2xl flex justify-center font-bold text-amber-800 m-6'>Lista de empleados</h1>
      <EmpleadoList></EmpleadoList>
    </main>
    
    </>
  )
}

export default App
