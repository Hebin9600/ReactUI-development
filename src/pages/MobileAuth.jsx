import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import { setAuthStatus } from "../redux/authSlice";

const MOBILE_WAIT_MS = 8000;

const MobileAuth = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const mobile = useSelector((state) => state.auth.mobile);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setAuthStatus("success"));
      navigate("/success", {
        state: {
          title: "Mobile Authorization Success",
          message: "Authorization approved. Continue to reset your password.",
          ctaLabel: "Go to Reset Password",
          ctaPath: "/reset-password",
        },
      });
    }, MOBILE_WAIT_MS);

    return () => clearTimeout(timer);
  }, [dispatch, navigate]);

  return (
    <CardWrapper title="Authorizing Mobile" subtitle="Please wait while we verify your mobile request.">
      <div className="d-flex flex-column align-items-center">
        <div className="spinner-border text-success mb-3" role="status" />
        <p className="mb-1 text-center">Demo mode: authorization completes automatically in a few seconds.</p>
        <p className="text-muted text-center">{mobile ? `Number: ${mobile}` : "Number not available."}</p>
      </div>
    </CardWrapper>
  );
};

export default MobileAuth;
