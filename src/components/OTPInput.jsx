import InputField from "./InputField";

const OTPInput = ({ value, onChange, error }) => (
  <InputField
    id="otp"
    label="One-Time Password"
    value={value}
    onChange={onChange}
    placeholder="Enter 6-digit OTP"
    error={error}
    maxLength={6}
  />
);

export default OTPInput;
