import { useNavigate, useLocation } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import Button from "../components/Button";

const Success = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const title = state?.title ?? "Success";
  const message = state?.message ?? "Operation completed successfully.";
  const ctaLabel = state?.ctaLabel ?? "Back to Login";
  const ctaPath = state?.ctaPath ?? "/login";

  return (
    <CardWrapper title={title}>
      <div className="alert alert-success" role="alert">
        {message}
      </div>
      <Button variant="success" onClick={() => navigate(ctaPath)}>
        {ctaLabel}
      </Button>
    </CardWrapper>
  );
};

export default Success;
