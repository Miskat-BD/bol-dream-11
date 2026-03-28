import axios from 'axios'
import './App.css'
import Navbar from './components/navbar/Navbar'
import Players from './components/Players/Players'
import Banner from './components/Banner/Banner'
import { Suspense, useState } from 'react'
import { Circles } from 'react-loader-spinner'
import { ToastContainer } from 'react-toastify'
import Footer from './Footer/Footer'



const playersPromise = axios.get('/playersData.json')

function App() {
  const [coin, setCoin] = useState(50000)
  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<Circles
        height="80"
        width="80"
        color="#4fa94d"
        ariaLabel="circles-loading"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
      />}>
        <Players playersPromise={playersPromise} setCoin={setCoin} coin={coin}></Players>
      </Suspense>
        
        <Footer/>

      {/* Toastify */}
      <ToastContainer />
    </>
  )
}

export default App
