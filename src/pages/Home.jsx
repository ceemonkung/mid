import { Card, Typography, Button } from "antd";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import katex from "katex";

const { Title, Paragraph } = Typography;

function Home() {
  const formulaRef = useRef(null);

  useEffect(() => {
    katex.render(
      "\\text{Selling Price} = \\text{Cost Price} + (\\text{Cost Price} \\times \\frac{\\text{Markup}}{100})",
      formulaRef.current,
      {
        throwOnError: false,
      }
    );
  }, []);

  return (
    <Card title="Profit Calculator Formula">
      <Title level={3}>Profit Formula</Title>

      <div
        ref={formulaRef}
        style={{
          fontSize: "22px",
          marginBottom: "20px",
        }}
      />

      <Paragraph>
        Example
      </Paragraph>

      <Paragraph>
        Cost Price = 100
      </Paragraph>

      <Paragraph>
        Markup = 20%
      </Paragraph>

      <Paragraph>
        Selling Price = 120
      </Paragraph>

      <Link to="/calculate">
        <Button type="primary">
          Go To Calculate
        </Button>
      </Link>
    </Card>
  );
}

export default Home;