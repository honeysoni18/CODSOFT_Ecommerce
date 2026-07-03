import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Row, Col, Card, ListGroup, Button, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CheckoutScreen() {
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [placedOrder, setPlacedOrder] = useState(null);

  const cart = useSelector((state) => state.cart);
  const { cartItems } = cart;

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const totalPrice = cartItems
    .reduce((acc, item) => acc + item.qty * item.price, 0)
    .toFixed(2);

  const placeOrderHandler = async () => {
    if (!userInfo) {
      navigate("/login?redirect=/checkout");
      return;
    }

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setLoading(true);

    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      const { data: createdOrder } = await axios.post(
        "http://127.0.0.1:8000/api/orders/add/",
        {
          items: cartItems.map((item) => ({
            _id: item._id || item.product,
            qty: Number(item.qty),
            price: Number(item.price),
          })),
          payment_method: paymentMethod,
        },
        config
      );

      setPlacedOrder(createdOrder);
      localStorage.setItem("latestOrder", JSON.stringify(createdOrder));
      localStorage.removeItem("cartItems");
      setOrderPlaced(true);
    } catch (error) {
      console.error("Error placing order:", error.response?.data || error.message);
      alert("Error placing order. Check console or Django logs.");
    } finally {
      setLoading(false);
    }
  };

  const viewDeliveryHandler = () => {
    if (placedOrder) {
      navigate(`/order/${placedOrder._id}`, { state: { order: placedOrder } });
    }
  };

  // Success screen
  if (orderPlaced) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <Card
          style={{
            padding: "30px",
            borderRadius: "20px",
            textAlign: "center",
            background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
            color: "white",
            boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
          }}
        >
          <h2>✅ Order Placed Successfully!</h2>
          <p>Thank you for shopping with us. Your order is being processed.</p>
          <Button
            style={{
              marginTop: "15px",
              borderRadius: "10px",
              backgroundColor: "#ffce00",
              color: "#222",
              fontWeight: "600",
              transition: "all 0.3s ease",
              boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "scale(1.05)";
              e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
            }}
            onClick={viewDeliveryHandler}
          >
            View Delivery Details
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <>
      <h3 className="text-center mt-3">Checkout Summary</h3>

      <Row className="mt-4">
        <Col md={8}>
          <ListGroup variant="flush">
            {cartItems.length === 0 ? (
              <ListGroup.Item>Your cart is empty.</ListGroup.Item>
            ) : (
              cartItems.map((item) => (
                <ListGroup.Item
                  key={item._id || item.product}
                  style={{
                    borderRadius: "12px",
                    marginBottom: "15px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                    transition: "transform 0.2s, box-shadow 0.2s",
                  }}
                  className="checkout-item-hover"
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
                    <Col md={4}>
                      <h5>{item.name}</h5>
                      <p>Qty: {item.qty}</p>
                    </Col>
                    <Col md={3}>Rs.{item.price}</Col>
                    <Col md={3}>
                      Rs.{(Number(item.price) * Number(item.qty)).toFixed(2)}
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))
            )}
          </ListGroup>
        </Col>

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
                    fontWeight: "700",
                    fontSize: "1.5rem",
                    color: "#fff",
                    textShadow: "2px 2px 6px rgba(0,0,0,0.8)",
                    padding: "5px 10px",
                    borderRadius: "10px",
                  }}
                >
                  Order Summary
                </h5>
              </ListGroup.Item>

              <ListGroup.Item style={{ background: "transparent", border: "none" }}>
                <strong
                  style={{
                    color: "#fff",
                    fontSize: "1.2rem",
                    textShadow: "1px 1px 5px rgba(0,0,0,0.7)",
                    padding: "3px 6px",
                    borderRadius: "6px",
                    display: "inline-block",
                  }}
                >
                  Total Price: Rs.{totalPrice}
                </strong>
              </ListGroup.Item>

              <ListGroup.Item style={{ background: "transparent", border: "none" }}>
                <h6
                  style={{
                    color: "#fff",
                    textShadow: "1px 1px 5px rgba(0,0,0,0.7)",
                    fontWeight: "500",
                    padding: "3px 6px",
                    borderRadius: "6px",
                    display: "inline-block",
                  }}
                >
                  Payment Method:
                </h6>
                <select
                  className="form-select mt-1"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                  }}
                >
                  <option value="Cash on Delivery">💵 Cash on Delivery</option>
                  <option value="Online Payment">💳 Online Payment</option>
                </select>
              </ListGroup.Item>

              <ListGroup.Item style={{ background: "transparent", border: "none" }}>
                <Button
                  type="button"
                  className="w-100"
                  style={{
                    borderRadius: "10px",
                    backgroundColor: "#ffce00",
                    color: "#222",
                    fontWeight: "600",
                    fontSize: "1.1rem",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                  }}
                  disabled={loading}
                  onClick={placeOrderHandler}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05)";
                    e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1)";
                    e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
                  }}
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </Button>
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
      </Row>

      <style>{`
        .checkout-item-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
      `}</style>
    </>
  );
}

export default CheckoutScreen;
