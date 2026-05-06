import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import OTPInput from "../components/OTPInput";
import Button from "../components/Button";
import { setOtpStatus } from "../redux/authSlice";

const Otp = () => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const email = useSelector((state) => state.auth.email);
  const demoOtp = "123456";
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onVerify = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError("OTP must be exactly 6 digits.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await new Promise((resolve) => setTimeout(resolve, 700));
      if (otp !== demoOtp) {
        throw new Error("Invalid OTP");
      }
      dispatch(setOtpStatus("success"));
      navigate("/success", {
        state: {
          title: "OTP Verified",
          message:
            "Email verification succeeded. Continue to set a new password.",
          ctaLabel: "Go to Reset Password",
          ctaPath: "/reset-password",
        },
      });
    } catch (err) {
      dispatch(setOtpStatus("failed"));
      navigate("/error", {
        state: {
          title: "OTP Verification Failed",
          message: "Invalid OTP or verification failed. Please start again.",
          ctaLabel: "Back to Reset Method",
          ctaPath: "/reset-method",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <CardWrapper
      title="Enter OTP"
      subtitle={
        email
          ? `OTP sent to ${email} (Demo OTP: ${demoOtp})`
          : `Enter OTP sent to your email. (Demo OTP: ${demoOtp})`
      }
    >
      <div className="alert alert-info py-2" role="alert">
        Enter OTP: <strong>{demoOtp}</strong>
      </div>
      <form onSubmit={onVerify}>
        <OTPInput
          value={otp}
          onChange={(e) => {
            setOtp(e.target.value.replace(/\D/g, ""));
            setError("");
          }}
          error={error}
        />
        <button
          type="button"
          className="btn btn-outline-secondary w-100 mb-2"
          onClick={() => {
            setOtp(demoOtp);
            setError("");
          }}
        >
          Auto-fill Demo OTP
        </button>
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? "Validating..." : "Validate OTP"}
        </Button>
      </form>
    </CardWrapper>
  );
};

export default Otp;
