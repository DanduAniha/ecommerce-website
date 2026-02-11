import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function ProductCard({ product }) {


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

  return (
    <>
    
    <Card style={{ width: '18rem' }}>
      <Link to={`/Product/${product.id}`}>
        <Card.Img variant="top" src={product.thumbnail} />
        <Card.Body>
          <Card.Title>{product.title}</Card.Title>
          <Card.Title>{product.id}</Card.Title>
          <Card.Text>
            Category: {product.category}
          </Card.Text>
          <Card.Text>
            Price: ${product.price}
          </Card.Text>
        </Card.Body>
      </Link>

      {/* ONLY THIS BUTTON ADDED */}
      <Button variant="primary" onClick={addToCart}>
        Add to Cart
      </Button>
    </Card>
    </>
  );
}

export default ProductCard;
