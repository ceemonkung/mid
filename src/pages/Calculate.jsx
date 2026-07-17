import { Card, InputNumber, Button, Typography } from "antd";

const { Title } = Typography;

function Calculate({
  costPrice,
  setCostPrice,
  markupPercentage,
  setMarkupPercentage,
  result,
  setResult,
}) {

  const calculate = () => {
    const sellingPrice =
      costPrice + (costPrice * markupPercentage) / 100;

    setResult(sellingPrice);
  };

  return (
    <Card title="Calculate Selling Price">

      <Title level={5}>Cost Price</Title>

      <InputNumber
        style={{ width: "100%" }}
        value={costPrice}
        onChange={(value) => setCostPrice(value)}
        placeholder="Enter Cost Price"
      />

      <br />
      <br />

      <Title level={5}>Markup Percentage (%)</Title>

      <InputNumber
        style={{ width: "100%" }}
        value={markupPercentage}
        onChange={(value) => setMarkupPercentage(value)}
        placeholder="Enter Markup %"
      />

      <br />
      <br />

      <Button
        type="primary"
        block
        onClick={calculate}
      >
        Calculate
      </Button>

      <br />
      <br />

      <Title level={4}>
        Result : {result}
      </Title>

    </Card>
  );
}

export default Calculate;