
import './App.css'
import Home from './Pages/Home/Home'
import StoreNavbar from './Components/Navbar/StoreNavbar'
import Product from './Pages/Home/Product/Product'
import {Routes,Route} from 'react-router-dom';
import CartPage from './Pages/Home/CartPage/Cart';

function App() {
  
  

  return (
    <>
      <div style={{overflow:'hidden'}}>
        <StoreNavbar/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Product/:id' element={<Product/>}/>
          <Route path='/cart' element={<CartPage/>}/>
        </Routes>
  
      </div>
    </>
    
  )
}

export default App;
