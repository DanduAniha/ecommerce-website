import './Home.css';
import React from 'react';
import Carousel from '../../Components/Navbar/Carousel/Carousel'
import CategoryCards from '../../Components/Navbar/CategoryCards'
import axios from 'axios'
import { useEffect,useState } from 'react'
import ProductCard from '../../Components/ProductCard'
import { useNavigate }from 'react-router-dom';
import {Routes,Route} from 'react-router-dom';
function Home(){
    const[storeproducts,setstoreproducts]=useState([]);
    const navigate = useNavigate();
  useEffect(()=>{
    async function getProducts(){
      // let k=await axios.get('https://dummyjson.com/products');
      
      let k=await axios.get('https://dummyjson.com/products?limit=100');
      console.log(k.data.products);
      setstoreproducts(k.data.products);
    }
    getProducts();
  },[])
    return(
        <>
        
        <Carousel/>
        <div style={{ display: "flex", justifyContent: "flex-end", padding: "15px" }}>
        <button
          onClick={() => navigate("/cart")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          🛒 Cart
        </button>
      </div>
       
      <div>
        <h1>Categories</h1>
        <div className='d-flex justify-content-start column-gap-3'>
          <CategoryCards fileName="food.png" categoryName="Food" />
<CategoryCards fileName="Clothes.png" categoryName="Clothes" />
<CategoryCards fileName="kitchen.png" categoryName="Kitchen" />
<CategoryCards fileName="furniture.png" categoryName="Furniture" />

        </div>
        <div>
          <h1>Products</h1>
          <div className='d-flex justify-content-start flex-wrap column-gap-3 row-gap-3'>
            {storeproducts&& storeproducts.length>1&&storeproducts.map(product=>{
              return <ProductCard product={product}/>

          })}</div>
          
        </div>
        <br/> <br/> <br/>
        <br/> <br/> <br/>
        <br/> <br/> <br/>
      </div>
   
      
        </>
    )
}
export default Home;