import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Container, Row, Col, Image } from "react-bootstrap";

function Details() {
    const { id } = useParams();
  const [products, setProducts] = useState([]);

  const fetchData = async () => {
    const response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    setProducts(data.products);
  };

  useEffect(() => {
    fetchData();
  }, [id])
  const res = products.find(p => p.id == id);
  return (
    <div>
        <div className="bg-warning p-4">
      {res && (
        <Container>
          <Row>
            <Col md={4}>
              <Image src={res.thumbnail}/>
            </Col>

            <Col md={6}>
              <h2 className="text-success">{res.title}</h2>
              <p><strong>Category:</strong> {res.category}</p>
              <p><strong>Price:</strong> {res.price}</p>
              <p><strong>Rating:</strong> {res.rating}</p>
              <p><strong>Stock:</strong>{res.stock}</p>
              <p>{res.description}</p>
            </Col>
          </Row>
        </Container>
      )}
    </div>
    </div>
  )
}

export default Details