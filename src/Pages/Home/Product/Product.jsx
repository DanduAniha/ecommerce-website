import './Product.css';
import { useState,useEffect } from 'react';
import ProductCarousel from '../../../Components/ProductCarousel/ProductCarousel';
import axios from 'axios';
import { useParams,useNavigate} from 'react-router-dom';
function Product(){
    const[product,setproduct]=useState({})
    const {id}=useParams();
    const navigate=useNavigate();

    useEffect(()=>{
        async function productdetails(){
            if(id){
                let product=await axios.get('https://dummyjson.com/products/'+id);
                console.log(product.data);
                setproduct(product.data);
        }   
            

        }
        productdetails();
    },[]);
   


  if (!product) return <h2>Loading...</h2>;
  const addToCart = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingProductIndex = cart.findIndex(
    (item) => item.id === product.id
  );

  if (existingProductIndex !== -1) {
    // 🔁 already exists → increase quantity
    cart[existingProductIndex].quantity += 1;
  } else {
    // 🆕 first time adding product
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  console.log("Cart after add:", cart);
};






    return(
        <>
        
            <div className='ProductPage d-flex'>
                <div className='productImagesDiv halfDiv d-flex justify-content-center align-items-center'>Left Half
                    <ProductCarousel images={product.images}/>
                </div>

                <div className='productInfoDiv halfDiv d-flex align-items-start'>
                    <div className='d-flex flex-column row-gap-3 p-4'>
                        <h1>{product.title}</h1>
                        <h3>Price:${product.price}</h3>
                        <h5>{product.category}</h5>
                        <p>{product.description}</p>
                        <button className='btn btn-primary btn-lg w-25' onClick={addToCart}>Add to Cart</button>
                    </div>
                    
                </div>
            </div>
            
             <div style={{ display: "flex", justifyContent: "flex-end", padding: "30px", gap:"20px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Home
        </button>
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
            
        </>
    )
}
export default Product;