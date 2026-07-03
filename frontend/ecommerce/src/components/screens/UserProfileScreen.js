import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../actions/useractions';
import { useNavigate } from 'react-router-dom';
import { Row, Col, Card, ListGroup, Spinner, Alert } from 'react-bootstrap';

const UserProfileScreen = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const userDetails = useSelector((state) => state.userDetails);
  const { loading, error, user } = userDetails;

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    } else {
      dispatch(getUserDetails());
    }
  }, [dispatch, userInfo, navigate]);

  return (
    <Row className="justify-content-center mt-4">
      <Col md={6}>
        <Card className="shadow-sm" style={{ borderRadius: '15px' }}>
          <Card.Header
            style={{
              background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
              color: 'white',
              fontWeight: '600',
              fontSize: '18px',
              borderTopLeftRadius: '15px',
              borderTopRightRadius: '15px',
            }}
          >
            User Details
          </Card.Header>
          <ListGroup variant="flush">
            {loading && (
              <ListGroup.Item className="text-center">
                <Spinner animation="border" variant="primary" />
              </ListGroup.Item>
            )}
            {error && <ListGroup.Item><Alert variant="danger">{error}</Alert></ListGroup.Item>}
            {!loading && user && (
              <>
                <ListGroup.Item>
                  <strong>Username:</strong> {user.username}
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Name:</strong> {user.name}
                </ListGroup.Item>
                <ListGroup.Item>
                  <strong>Email:</strong> {user.email}
                </ListGroup.Item>
              </>
            )}
          </ListGroup>
        </Card>
      </Col>
    </Row>
  );
};

export default UserProfileScreen;
