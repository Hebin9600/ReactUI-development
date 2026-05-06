import { useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import Button from "../components/Button";

const ForgotPassword = () => {
  const navigate = useNavigate();

  return (
    <CardWrapper
      title="Forgot Password"
      subtitle="Start the recovery process by selecting a reset method."
    >
      <Button onClick={() => navigate("/reset-method")} variant="primary">
        Continue
      </Button>
    </CardWrapper>
  );
};

export default ForgotPassword;
