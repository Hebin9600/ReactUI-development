import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { setEmail, setOtpStatus } from "../redux/authSlice";

const EmailEntry = () => {
  const [email, setEmailValue] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    dispatch(setEmail(email));
    dispatch(setOtpStatus("pending"));
    navigate("/otp");
  };

  return (
    <CardWrapper title="Reset via Emai">
      <form onSubmit={onSubmit}>
        <InputField
          id="reset-email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmailValue(e.target.value);
            setError("");
          }}
          placeholder="name@example.com"
          error={error}
        />
        <Button type="submit" variant="primary">
          Send OTP
        </Button>
      </form>
    </CardWrapper>
  );
};

export default EmailEntry;
