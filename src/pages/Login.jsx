import { Link, useNavigate } from "react-router-dom";
import CardWrapper from "../components/CardWrapper";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { useState } from "react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onLogin = (e) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!validEmail) {
      setError("Enter a valid email address.");
      return;
    }

    if (password !== "admin123") {
      setError("Invalid credentials. Use password: admin123");
      return;
    }

    setError("");
    navigate("/dashboard");
  };

  return (
    <CardWrapper title="Login">
      <form onSubmit={onLogin}>
        <InputField
          id="login-email"
          label="Email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder="name@example.com"
        />
        <InputField
          id="login-password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          placeholder="Enter password"
        />
        {error ? (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        ) : null}
        <Button type="submit" variant="dark" className="mb-3">
          Login
        </Button>
      </form>
      <div className="text-center">
        <Link to="/forgot" className="text-decoration-none">
          Forgot Password?
        </Link>
      </div>
    </CardWrapper>
  );
};

export default Login;
