import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { Table, Button, Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Loader from "../loader";
import Message from "../message";

function MyOrdersScreen() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { userInfo } = useSelector((state) => state.userLogin);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userInfo) {
        navigate("/login");
        return;
      }
      try {
        const config = {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        };
        const { data } = await axios.get(
          "http://127.0.0.1:8000/api/orders/myorders/",
          config
        );
        setOrders(data);
      } catch (err) {
        setError(err.response?.data?.detail || "Failed to fetch orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [userInfo, navigate]);

  if (loading) return <Loader />;
  if (error) return <Message variant="danger">{error}</Message>;

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center" style={{ fontWeight: "700" }}>
        My Orders
      </h2>
      {orders.length === 0 ? (
        <Message>No recent orders found.</Message>
      ) : (
        <Card
          style={{
            borderRadius: "15px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            overflowX: "auto",
          }}
        >
          <Table striped hover responsive style={{ marginBottom: 0 }}>
            <thead style={{ background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)", color: "Black", textShadow: "1px 1px 4px rgba(133, 124, 233, 0.7)" }}>
              <tr>
                <th>Order ID</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td style={{ fontWeight: "500" }}>{order.id}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>Rs.{Number(order.totalPrice).toFixed(2)}</td>
                  <td>{order.paymentMethod}</td>
                  <td>
                    <Button
                      variant="warning"
                      style={{ fontWeight: "600", borderRadius: "8px" }}
                      onClick={() =>
                        navigate(`/order/${order._id}`, { state: { order } })
                      }
                    >
                      Details
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </div>
  );
}

export default MyOrdersScreen;
