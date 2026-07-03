import React, { useState, useEffect } from "react";
import {
  Row,
  Col,
  Card,
  Image,
  ListGroup,
  Button,
  Container,
  Form,
} from "react-bootstrap";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { listProductsDetails } from "../../actions/productactions";
import Loader from "../loader";
import Message from "../message";
import Rating from "../Rating";

function ProductScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  const productDetails = useSelector((state) => state.productdetails);
  const { loading, error, product } = productDetails;

  const [qty, setQty] = useState(1);

  const addToCartHandler = () => {
    navigate(`/Cart/${id}?qty=${qty}`);
  };

  useEffect(() => {
    dispatch(listProductsDetails(id));
  }, [dispatch, id]);

  return (
    <Container className="mt-4">
      <Link
        to="/"
        className="btn btn-dark mb-3"
        style={{
          borderRadius: "10px",
          padding: "8px 20px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        Go Back
      </Link>

      {loading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">{error}</Message>
      ) : (
        <Row>
          {/* Product Image */}
          <Col md={6}>
            <Card className="shadow-sm mb-3" style={{ borderRadius: "15px", overflow: "hidden" }}>
              <div
                style={{
                  width: "100%",
                  height: "400px", // fixed frame height
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#f5f5f5", // optional light background
                  overflow: "hidden",
                }}
              >
                <Image
                  src={product.image}
                  alt={product.productname}
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain", // fit image inside frame
                  }}
                />
              </div>
            </Card>
          </Col>

          {/* Product Details */}
          <Col md={3}>
            <Card className="shadow-sm mb-3" style={{ borderRadius: "15px" }}>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <h3>{product.productname}</h3>
                </ListGroup.Item>
                <ListGroup.Item>
                  <Rating
                    value={product.rating}
                    text={`${product.numberreviews} reviews`}
                    color="#f8e825"
                  />
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Brand:</strong> {product.productbrand}
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Description:</strong> {product.productinfo}
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>

          {/* Purchase Card */}
          <Col md={3}>
            <Card
              className="shadow-sm mb-3"
              style={{ borderRadius: "15px", padding: "15px" }}
            >
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <Row>
                    <Col>Price:</Col>
                    <Col>
                      <strong>Rs.{product.price}</strong>
                    </Col>
                  </Row>
                </ListGroup.Item>

                <ListGroup.Item>
                  <Row>
                    <Col>Status:</Col>
                    <Col>{product.stockcount > 0 ? "In Stock" : "Out of Stock"}</Col>
                  </Row>
                </ListGroup.Item>

                {product.stockcount > 0 && (
                  <ListGroup.Item>
                    <Row>
                      <Col>Qty</Col>
                      <Col xs="auto">
                        <Form.Control
                          as="select"
                          value={qty}
                          onChange={(e) => setQty(Number(e.target.value))}
                          style={{ borderRadius: "10px" }}
                        >
                          {[...Array(product.stockcount).keys()].map((x) => (
                            <option key={x + 1} value={x + 1}>
                              {x + 1}
                            </option>
                          ))}
                        </Form.Control>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                )}

                <ListGroup.Item>
                  <Button
                    className="w-100"
                    style={{
                      borderRadius: "10px",
                      background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                      color: "white",
                      fontWeight: "600",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                      transition: "all 0.3s ease",
                    }}
                    disabled={product.stockcount === 0}
                    onClick={addToCartHandler}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.03)";
                      e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.35)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
                    }}
                  >
                    Add to Cart
                  </Button>
                </ListGroup.Item>
              </ListGroup>
            </Card>
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default ProductScreen;
