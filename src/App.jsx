// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import { Route, Routes } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Products from './pages/Products';
import AddNewProduct from './pages/AddNewProduct';
import ProductDeatails from './pages/ProductDeatails';

function App() {

  return (
    <>
      <Navbar />
      <div className='row'>
        <div className='col-2 sidebar p-4 text-center shadow-sm '>
          <Sidebar />
        </div>
        <div className='col-10'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='products' element={<Products />} />
            <Route path='products/add' element={<AddNewProduct />} />
            <Route path='products/:productId' element={<ProductDeatails />} />
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App;
