import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { setAuthStatus, setMobile } from "../redux/authSlice";

const MobileEntry = () => {
  const [mobile, setMobileValue] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(mobile)) {
      setError("Mobile number must be 10 digits.");
      return;
    }

    dispatch(setMobile(mobile));
    dispatch(setAuthStatus("pending"));
    navigate("/mobile-auth");
  };

  return (
    <CardWrapper title="Reset via Mobile" subtitle="Enter your 10-digit mobile number.">
      <form onSubmit={onSubmit}>
        <InputField
          id="mobile"
          label="Mobile Number"
          value={mobile}
          onChange={(e) => {
            setMobileValue(e.target.value.replace(/\D/g, ""));
            setError("");
          }}
          placeholder="9876543210"
          maxLength={10}
          error={error}
        />
        <Button type="submit" variant="success">
          Continue
        </Button>
      </form>
    </CardWrapper>
  );
};

export default MobileEntry;
