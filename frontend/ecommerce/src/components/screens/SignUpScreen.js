import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Form,
  Card,
  CardHeader,
  InputGroup,
} from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../loader.js";
import Message from "../message.js";
import { validEmail, validPassword } from "./Regex.js";
import { signup } from "../../actions/useractions.js";

function SignUpScreen() {
  const navigate = useNavigate();
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [pass1, setPass1] = useState("");
  const [pass2, setPass2] = useState("");
  const [message, setMessage] = useState("");
  const [show, setShow] = useState("fa fa-eye-slash");

  const dispatch = useDispatch();
  const location = useLocation();
  const redirect = location.search ? location.search.split("=")[1] : "/";

  const userSignup = useSelector((state) => state.userSignup);
  const { error, loading, userInfo } = userSignup;

  useEffect(() => {
    if (userInfo) {
      setMessage("Signup successful! Please activate your account.");
      setFname("");
      setLname("");
      setEmail("");
      setPass1("");
      setPass2("");
      // navigate("/login"); // optional redirect
    }
  }, [userInfo]);

  const showPassword = () => {
    const x = document.getElementById("pass1");
    const y = document.getElementById("pass2");
    if (x.type === "password") {
      x.type = "text";
      y.type = "text";
      setShow("fa fa-eye");
    } else {
      x.type = "password";
      y.type = "password";
      setShow("fa fa-eye-slash");
    }
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (pass1 !== pass2) {
      setMessage("Passwords do not match!");
    } else if (!validEmail.test(email)) {
      setMessage("Invalid Email!");
    } else if (!validPassword.test(pass1)) {
      setMessage("Password doesn't meet the criteria!");
    } else {
      dispatch(signup(fname, lname, email, pass1));
      setMessage("Signup successful! Please activate your account.");
    }
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={5}>
          <Card className="shadow-sm" style={{ borderRadius: "15px" }}>
            <CardHeader
              as="h3"
              className="text-center text-light"
              style={{
                background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                borderTopLeftRadius: "15px",
                borderTopRightRadius: "15px",
              }}
            >
              Signup
            </CardHeader>
            <Card.Body>
              {message && <Message variant="info">{message}</Message>}
              {error && <Message variant="danger">{error}</Message>}
              {loading && <Loader />}
              <Form onSubmit={submitHandler}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    <i className="fa fa-user"></i> First Name
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter Your First Name"
                    value={fname}
                    required
                    onChange={(e) => setFname(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <i className="fa fa-user"></i> Last Name
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter Your Last Name"
                    value={lname}
                    required
                    onChange={(e) => setLname(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <i className="fa-regular fa-envelope"></i> Email
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter Your Email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <i className={show}></i> Password
                  </Form.Label>
                  <InputGroup>
                    <InputGroup.Checkbox onChange={showPassword} />
                    <Form.Control
                      type="password"
                      placeholder="Enter Password"
                      value={pass1}
                      id="pass1"
                      required
                      onChange={(e) => setPass1(e.target.value)}
                    />
                  </InputGroup>
                  <small className="text-muted">
                    Must contain a-z, A-Z, 0-9, special char & min 5 chars
                  </small>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <i className={show}></i> Confirm Password
                  </Form.Label>
                  <InputGroup>
                    <InputGroup.Checkbox onChange={showPassword} />
                    <Form.Control
                      type="password"
                      placeholder="Confirm Password"
                      value={pass2}
                      id="pass2"
                      required
                      onChange={(e) => setPass2(e.target.value)}
                    />
                  </InputGroup>
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button
                    type="submit"
                    style={{
                      background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                      border: "none",
                      borderRadius: "10px",
                      padding: "10px",
                      fontWeight: "600",
                    }}
                  >
                    Signup
                  </Button>
                </div>
              </Form>

              <Row className="py-3">
                <Col className="text-center">
                  Already a user? <Link to="/login">Login</Link>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default SignUpScreen;
