import { useEffect, useState } from "react";
import { Card, Image, Row, Col } from "antd";

function FetchApi() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      });
  }, []);

  return (
    <div>
      <h1>Fake Store API</h1>

      <Row gutter={[16, 16]}>
        {products.map((item) => (
          <Col xs={24} md={12} key={item.id}>
            <Card
              hoverable
              cover={
                <Image
                  src={item.image}
                  height={250}
                  style={{ objectFit: "contain" }}
                />
              }
            >
              <h3>{item.title}</h3>

              <p>
                <b>Price :</b> ${item.price}
              </p>

              <p>
                <b>Category :</b> {item.category}
              </p>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default FetchApi;