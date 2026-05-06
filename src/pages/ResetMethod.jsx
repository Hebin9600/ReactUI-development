import { useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import Button from "../components/Button";

const ResetMethod = () => {
  const navigate = useNavigate();

  return (
    <CardWrapper title="Choose Reset Method" subtitle="Select how you want to recover your account.">
      <div className="d-grid gap-3">
        <Button variant="primary" onClick={() => navigate("/email")}>
          Reset via Email
        </Button>
        <Button variant="success" onClick={() => navigate("/mobile")}>
          Reset via Mobile
        </Button>
      </div>
    </CardWrapper>
  );
};

export default ResetMethod;
