import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Result } from "antd";

function NotFound() {

  const navigate = useNavigate();

  useEffect(() => {

    const timer = setTimeout(() => {

      navigate("/");

    },1000);

    return ()=>clearTimeout(timer);

  },[]);

  return (

    <Result
      status="404"
      title="404"
      subTitle="Page Not Found"
    />

  );

}

export default NotFound;