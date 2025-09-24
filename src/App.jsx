// import { useState } from 'react'
import { Suspense } from 'react'
import './App.css'
import Footer from './componets/Footer'
import IssueMangement from './componets/IssueMangement'
import Navbar from './componets/Navbar'
import Toggle_Btn from './componets/Toggle_Btn'

const fetchIssues = async () =>{
  const result = await fetch("/data.json")
  return result.json();
}



function App() {

  const fetchPromise = fetchIssues()




  return (
    <>
      <Navbar></Navbar>

      <Suspense fallback={"Loadding .... .. .. ..."}>
        <IssueMangement fetchPromise ={fetchPromise }></IssueMangement>
      </Suspense>







      <Footer></Footer>



    </>
  )
}
// 
export default App
