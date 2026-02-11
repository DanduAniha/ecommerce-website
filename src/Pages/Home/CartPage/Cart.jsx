import './Cart.css';
import {useState,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';


function CartPage() {
  const navigate = useNavigate();
  const [productsInCart, setProductsInCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const cartData = JSON.parse(localStorage.getItem("cart")) || [];

    // ensure quantity exists
    const updatedCart = cartData.map(item => ({
      ...item,
      quantity: item.quantity ? item.quantity : 1
    }));

    setProductsInCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  }, []);

  // Empty cart
  if (productsInCart.length === 0) {
    return (
    <div style={{ padding: "20px" }}>
      <h2>Cart is Empty</h2>

      <button
        className="btn btn-primary mt-3"
        onClick={() => navigate("/")}
      >
        Home
      </button>
    </div>
  );
  }

  // Correct order total
  const ordervalue = productsInCart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const increaseQty = (index) => {
  const updatedCart = [...productsInCart];
  updatedCart[index].quantity += 1;

  setProductsInCart(updatedCart);
  localStorage.setItem("cart", JSON.stringify(updatedCart));
};
const decreaseQty = (index) => {
  const updatedCart = [...productsInCart];

  if (updatedCart[index].quantity > 1) {
    updatedCart[index].quantity -= 1;
  } else {
    // quantity = 1 → remove item
    updatedCart.splice(index, 1);
  }

  setProductsInCart(updatedCart);
  localStorage.setItem("cart", JSON.stringify(updatedCart));
};


  // ✅ REMOVE FUNCTION (INDEX BASED)
  const removeFromCart = (indexToRemove) => {
    const updatedCart = productsInCart.filter(
      (_, index) => index !== indexToRemove
    );

    setProductsInCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

    return(
        <>
         
        <div className='d-flex'>
            <div className='listOfProducts w-75 d-flex flex-column row-gap-3 py-3'>
                {productsInCart&&productsInCart.length>0&&productsInCart.map((product,index)=>{
                    return <div className='productInCart' key={index}>
                    <img src={product.thumbnail} alt="" width={'250px'}/>
                    <div className='productInCartDetails'>
                        <h1>{product.title}</h1>
                        <h6>{product.description}</h6>
                        <h6>Quantity:{product.quantity}</h6>
                        <div className="btn-group mt-2 gap-2" role="group">
                        <div className="d-flex gap-2 mt-2" width={'38px'} height={'38px'}  gap={'20px'}>
  <button
    className="btn btn-outline-secondary" width={'38px'} height={'20px'}
    onClick={() => decreaseQty(index)}
  >
    -
  </button>

  <button
    className="btn btn-outline-secondary"
    onClick={() => increaseQty(index)}
  >
    +
  </button>
</div>
                        <button
            className="btn btn-danger" gap={'10px'} marginTop={'30px'}
            onClick={() => removeFromCart(index)}
          >
            Remove
          </button>
                    </div>
                </div>
          </div>

                })}
                 
                

            </div>
            <div className='orderSummary w-25'>
                <h1>Order Summary</h1>
                <div className='productsInOrder'>
                    {productsInCart&&productsInCart.length>0&&productsInCart.map(product=>{
                    return <div className='d-flex'>
                    <img src={product.thumbnail} alt="" width={'150px'}/>
                    <div className='productInCartDetails'>
                        <h1>{product.title}</h1>
                        <h6>Quantity:{product.quantity}</h6>
                        <h6>Price:${product.price}</h6>
                    </div>
                    
                </div>
                })}
                <h1>Order Total:${ordervalue}</h1>
            

                </div>
                

            </div>
        </div>
         <div style={{ display: "flex", justifyContent: "flex-end", padding: "15px" }}>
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
      </div>
        
        
        </>
    )

}
export default CartPage;