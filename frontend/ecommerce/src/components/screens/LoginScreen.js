import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Form,
  Card,
  InputGroup,
} from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../loader.js";
import Message from "../message.js";
import { login } from "../../actions/useractions.js";

function LoginScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState("fa fa-eye-slash");
  const dispatch = useDispatch();
  const location = useLocation();
  const redirect = location.search ? location.search.split("=")[1] : "/";

  const userLogin = useSelector((state) => state.userLogin);
  const { error, loading, userInfo } = userLogin;

  useEffect(() => {
    if (userInfo) {
      navigate(redirect);
    }
  }, [userInfo, navigate, redirect]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login(email, password));
  };

  const togglePassword = () => {
    const x = document.getElementById("passwordInput");
    if (x.type === "password") {
      x.type = "text";
      setShow("fa fa-eye");
    } else {
      x.type = "password";
      setShow("fa fa-eye-slash");
    }
  };

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={5}>
          {loading ? (
            <Loader />
          ) : error ? (
            <Message variant="danger">{error}</Message>
          ) : null}

          <Card
            style={{
              borderRadius: "15px",
              boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
              overflow: "hidden",
            }}
          >
            <Card.Header
              className="text-center"
              style={{
                background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                color: "white",
                fontWeight: "700",
                fontSize: "1.5rem",
                padding: "15px",
                textShadow: "1px 1px 4px rgba(0,0,0,0.7)",
              }}
            >
              Login
            </Card.Header>
            <Card.Body>
              <Form onSubmit={submitHandler}>
                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>
                    <i className="fa-regular fa-envelope"></i> Email
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      borderRadius: "10px",
                      padding: "10px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <i className={show}></i> Password
                  </Form.Label>
                  <InputGroup>
                    <Form.Control
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      id="passwordInput"
                      required
                      onChange={(e) => setPassword(e.target.value)}
                      style={{
                        borderRadius: "10px",
                        padding: "10px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                      }}
                    />
                    <Button
                      variant="outline-secondary"
                      onClick={togglePassword}
                      style={{
                        borderTopRightRadius: "10px",
                        borderBottomRightRadius: "10px",
                      }}
                    >
                      <i className={show}></i>
                    </Button>
                  </InputGroup>
                </Form.Group>

                <div className="d-grid gap-2 mt-3">
                  <Button
                    type="submit"
                    style={{
                      borderRadius: "10px",
                      background: "linear-gradient(135deg, #ffce00 0%, #ff9f00 100%)",
                      color: "#222",
                      fontWeight: "600",
                      fontSize: "1.1rem",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.03)";
                      e.target.style.boxShadow = "0 6px 20px rgba(0,0,0,0.35)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
                    }}
                  >
                    Login
                  </Button>
                </div>
              </Form>

              <Row className="py-3 text-center">
                <Col>
                  New User? <Link to="/signup">Sign Up</Link>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default LoginScreen;
