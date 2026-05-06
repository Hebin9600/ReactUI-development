import { useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import Button from "../components/Button";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <CardWrapper title="Dashboard" subtitle="Demo login successful.">
      <div className="alert alert-success" role="alert">
        You are logged in.
      </div>
      <Button variant="primary" onClick={() => navigate("/login")}>
        Logout
      </Button>
    </CardWrapper>
  );
};

export default Dashboard;
