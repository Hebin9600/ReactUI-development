import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { setResetStatus } from "../redux/authSlice";

const ResetPassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    try {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 700));
      dispatch(setResetStatus("success"));
      navigate("/success", {
        state: {
          title: "Password Reset Success",
          message: "Your password has been reset successfully.",
          ctaLabel: "Back to Login",
          ctaPath: "/login",
        },
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <CardWrapper title="Set New Password" subtitle="Enter your new password and confirm it.">
      <form onSubmit={onSubmit}>
        <InputField
          id="new-password"
          label="New Password"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((prev) => ({ ...prev, password: "" }));
          }}
          placeholder="Minimum 8 characters"
          error={errors.password}
        />
        <InputField
          id="confirm-password"
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            setErrors((prev) => ({ ...prev, confirmPassword: "" }));
          }}
          placeholder="Re-enter new password"
          error={errors.confirmPassword}
        />
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? "Submitting..." : "Reset Password"}
        </Button>
      </form>
    </CardWrapper>
  );
};

export default ResetPassword;
