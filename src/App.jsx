import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Component/Navbar'
import AddProduct from './Component/AddProduct'
import Showproduct from './Component/Showproduct';
import EditProduct from './Component/EditProduct';
import { ToastContainer } from 'react-toastify';

const App = () => {
  return (
    <div>

<BrowserRouter>
<Navbar/>
<Routes>

  <Route path='/add-product' element={<AddProduct/>}/>
  <Route path='/show-product'  element={<Showproduct/>} />
  <Route path='' element={<EditProduct/>} />

  
</Routes>
</BrowserRouter>
<ToastContainer/>
    </div>
  )
}

export default App