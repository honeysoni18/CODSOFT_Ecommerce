
import { React,useState,useEffect} from 'react'
import { Container,Card, ListGroup } from 'react-bootstrap'
import axios from 'axios'
import {Row,Col} from 'react-bootstrap'
import Products from '../products.js'
import { listProducts } from '../../actions/productactions.js'
import { useDispatch,useSelector } from 'react-redux'
import Loader from '../loader.js'
import Message from '../message.js'



function HomeScreen() {
  const dispatch=useDispatch()
  const productsList=useSelector((state)=>state.productsList);
  const{error,loading,products}=productsList
useEffect(()=>{
  dispatch(listProducts())

},[dispatch])

  return (

    <Container>
     <div
  style={{
    background:
      "linear-gradient(135deg,#0f172a,#1e3a8a,#2563eb)",
    color: "#fff",
    borderRadius: "24px",
    padding: "70px 30px",
    textAlign: "center",
    marginTop: "20px",
    marginBottom: "40px",
    boxShadow: "0 20px 50px rgba(0,0,0,.2)"
  }}
>
    <h1
      style={{
        fontWeight: "700",
        fontSize: "3rem",
        marginBottom: "15px"
      }}
    >
        Upgrade Your Lifestyle
    </h1>

    <p
      style={{
        fontSize: "20px",
        opacity: ".9",
        maxWidth: "700px",
        margin: "auto"
      }}
    >
        Discover premium gadgets, smart devices and
        unbeatable deals—all in one place.
    </p>

    <button
      className="btn btn-light btn-lg mt-4 px-4"
    >
        Shop Now
    </button>
</div>


<Row className="mb-5 text-center">

<Col md={3}>
<Card className="shadow-sm border-0 p-4">
<h2>📱</h2>
<h5>Mobiles</h5>
</Card>
</Col>

<Col md={3}>
<Card className="shadow-sm border-0 p-4">
<h2>💻</h2>
<h5>Laptops</h5>
</Card>
</Col>

<Col md={3}>
<Card className="shadow-sm border-0 p-4">
<h2>⌚</h2>
<h5>Watches</h5>
</Card>
</Col>

<Col md={3}>
<Card className="shadow-sm border-0 p-4">
<h2>🎧</h2>
<h5>Accessories</h5>
</Card>
</Col>

</Row>
      
      
      <Row className="g-4">
        {
          loading?(
           <Loader/>
          ):error?(
            <Message variant='danger'>{error}</Message>
          ):(
                    products.map((product) => {
  return (
    
    <Col key={product._id} sm={12} md={6} lg={4} xl={3}>
      <Products product={product}/>
      

    </Col>
  );
})
          )
        }

      </Row>

    </Container>  )
}

export default HomeScreen
