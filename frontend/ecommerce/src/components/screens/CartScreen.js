import React, { useEffect } from "react";
import {
  Row,
  Col,
  Card,
  Image,
  ListGroup,
  Button,
  Form,
} from "react-bootstrap";
import { Link, useParams, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../../actions/cartactions";
import Loader from "../loader";
import Message from "../message";

function CartScreen({ params }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const productId = id;
  const qty = location.search ? Number(location.search.split("=")[1]) : 1;

  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  useEffect(() => {
    if (productId) {
      dispatch(addToCart(productId, qty));
    }
  }, [dispatch, productId, qty]);

  const removefromCartHandler = (id) => {
    dispatch(removeFromCart(id));
  };

  const checkoutHandler = () => {
    if (userInfo) {
      navigate("/checkout");
    } else {
      navigate("/login?redirect=/checkout");
    }
  };

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cartItems
    .reduce((acc, item) => acc + item.qty * item.price, 0)
    .toFixed(2);

  return (
    <>
      {cartItems.length === 0 ? (
        <Message variant="info">
          Your cart is empty <Link to="/">Go Back</Link>
        </Message>
      ) : (
        <ListGroup variant="flush">
          {cartItems.map((item) => (
            <ListGroup.Item
              key={item.product}
              style={{
                borderRadius: "12px",
                marginBottom: "15px",
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              className="cart-item-hover"
            >
              <Row className="align-items-center">
                <Col md={2}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fluid
                    rounded
                    style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
                  />
                </Col>

                <Col md={3}>
                  <Link
                    to={`/product/${item.product}`}
                    style={{ textDecoration: "none", color: "#222" }}
                  >
                    <h5>{item.name}</h5>
                  </Link>
                  <h6 style={{ fontStyle: "italic", color: "#555" }}>
                    {item.brand}
                  </h6>
                </Col>

                <Col md={2} style={{ fontWeight: "500" }}>
                  Rs.{item.price}
                </Col>

                <Col md={2}>
                  <Form.Control
                    as="select"
                    value={item.qty}
                    onChange={(e) =>
                      dispatch(addToCart(item.product, Number(e.target.value)))
                    }
                    style={{
                      borderRadius: "8px",
                      borderColor: "#ccc",
                      padding: "5px",
                    }}
                  >
                    {[...Array(item.stockcount).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </Form.Control>
                </Col>

                <Col md={1}>
                  <Button
                    type="button"
                    variant="danger"
                    onClick={() => removefromCartHandler(item.product)}
                    style={{ borderRadius: "8px" }}
                  >
                    <i className="fas fa-trash"></i>
                  </Button>
                </Col>
              </Row>
            </ListGroup.Item>
          ))}
        </ListGroup>
      )}

      {/* Checkout Card */}
      <Row className="mt-4 justify-content-center">
        <Col md={4}>
          <Card
            style={{
              borderRadius: "15px",
              padding: "20px",
              boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
              background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
              color: "white",
            }}
          >
            <ListGroup variant="flush">
              <ListGroup.Item
                style={{
                  background: "transparent",
                  border: "none",
                  textAlign: "center",
                }}
              >
                <h5
                  style={{
                    color: "white",
                    fontWeight: "600",
                    fontSize: "1.3rem",
                    textShadow: "1px 1px 6px rgba(0,0,0,0.7)",
                  }}
                >
                  Subtotal ({totalItems} items) : Rs.{totalPrice}
                </h5>
              </ListGroup.Item>
              <ListGroup.Item
                style={{ background: "transparent", border: "none" }}
              >
                <Button
                  type="button"
                  className="btn-block"
                  style={{
                    width: "100%",
                    borderRadius: "10px",
                    backgroundColor: "#ffce00",
                    color: "#222",
                    fontWeight: "600",
                    fontSize: "1.1rem",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  }}
                  disabled={cartItems.length === 0}
                  onClick={checkoutHandler}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05)";
                    e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1)";
                    e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
                  }}
                >
                  Proceed to Checkout
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>

      {/* Hover Animations */}
      <style>{`
        .cart-item-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
      `}</style>
    </>
  );
}

export default CartScreen;
