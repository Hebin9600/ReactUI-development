import { useLocation, useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import Button from "../components/Button";

const ErrorPage = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const title = state?.title ?? "Something Went Wrong";
  const message = state?.message ?? "Unable to complete this request.";
  const ctaLabel = state?.ctaLabel ?? "Back to Reset Method";
  const ctaPath = state?.ctaPath ?? "/reset-method";

  return (
    <CardWrapper title={title}>
      <div className="alert alert-danger" role="alert">
        {message}
      </div>
      <Button variant="danger" onClick={() => navigate(ctaPath)}>
        {ctaLabel}
      </Button>
    </CardWrapper>
  );
};

export default ErrorPage;
