import { Card, Typography } from "antd";
import { useEffect, useRef } from "react";
import katex from "katex";

const { Title, Paragraph } = Typography;

function Home() {
  const formulaRef = useRef(null);

  useEffect(() => {
    katex.render(
      "\\text{Profit/Loss \\%} = \\frac{\\text{Selling Price}-\\text{Cost Price}}{\\text{Cost Price}} \\times 100\\%",
      formulaRef.current,
      {
        throwOnError: false,
      }
    );
  }, []);

  return (
    <Card>
      <Title level={2}>Profit / Loss Formula</Title>

      <div
        ref={formulaRef}
        style={{
          fontSize: "28px",
          margin: "30px 0",
          textAlign: "center",
        }}
      />

      <Paragraph>
        สูตรเปอร์เซ็นต์กำไรหรือขาดทุน
      </Paragraph>

      <Paragraph>
        = (ราคาขาย - ราคาทุน) ÷ ราคาทุน × 100%
      </Paragraph>
    </Card>
  );
}

export default Home;