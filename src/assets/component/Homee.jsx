import React, { useEffect, useState } from 'react'
import {Row,Col} from 'react-bootstrap';
import Carddis from './Carddis';

function Homee() {
    const [product, setProduct] = useState([])

  const fetchdata = async () => {
    const result = await fetch("https://dummyjson.com/products")
    console.log(result,"rtyu");
    result.json().then(data=>
    setProduct(data.products))
  }
  console.log(product);
  
  useEffect(() => 
    fetchdata,[])
  return (
   
    <div className='bg-dark p-3'>
     
        <Row>
          {product.map((a) => (
          <Col
               sm={6} md={4} lg={4}>
              <Carddis data={a}/>
          </Col>
        ))}
        </Row>
     
    
    </div>
  )
}

export default Homee