import { Route, Routes } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Products from './pages/Products';
import AddNewProduct from './pages/AddNewProduct';
import EditProduct from './pages/EditProduct';
import ProductDeatails from './pages/ProductDeatails';
import Categories from './pages/Categories';
import CategoryProducts from './pages/CategoryProducts';
import Statistics from './pages/Statistics';

function App() {

  return (
    <>
      <Navbar />
      <div className='row'>
        <div className='col-2'>
          <Sidebar />
        </div>
        <div className='col-10'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='products' element={<Products />} />
            <Route path='products/add' element={<AddNewProduct />} />
            <Route path='products/:productId/edit' element={<EditProduct />} />
            <Route path='products/:productId' element={<ProductDeatails />} />
            <Route path='products/category/:categoryName' element={<CategoryProducts />} />
            <Route path='categories' element={<Categories />} />
            <Route path='statistics' element={<Statistics />} />
          </Routes>
        </div>
      </div>
    </>
  )
}

export default App;
