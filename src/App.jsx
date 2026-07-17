import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Layout, Menu } from "antd";

import Home from "./pages/Home";
import Calculate from "./pages/Calculate";
import FetchApi from "./pages/FetchApi";
import NotFound from "./pages/NotFound";

const { Header, Content, Footer } = Layout;

function App() {
  const [costPrice, setCostPrice] = useState(0);
  const [markupPercentage, setMarkupPercentage] = useState(0);
  const [result, setResult] = useState(0);

  return (
    <BrowserRouter>
      <Layout style={{ minHeight: "100vh" }}>
        <Header>
          <Menu
            theme="dark"
            mode="horizontal"
            items={[
              {
                key: "1",
                label: <Link to="/">Home</Link>,
              },
              {
                key: "2",
                label: <Link to="/calculate">Calculate</Link>,
              },
              {
                key: "3",
                label: <Link to="/fetchapi">Fetch API</Link>,
              },
            ]}
          />
        </Header>

        <Content style={{ padding: 20 }}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/calculate"
              element={
                <Calculate
                  costPrice={costPrice}
                  setCostPrice={setCostPrice}
                  markupPercentage={markupPercentage}
                  setMarkupPercentage={setMarkupPercentage}
                  result={result}
                  setResult={setResult}
                />
              }
            />

            <Route path="/fetchapi" element={<FetchApi />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Content>

        <Footer style={{ textAlign: "center" }}>
          Midterm React Exam
        </Footer>
      </Layout>
    </BrowserRouter>
  );
}

export default App;