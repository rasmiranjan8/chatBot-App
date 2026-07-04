import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import PasswordInput from "../components/auth/PasswordInput";
import AuthButton from "../components/auth/AuthButton";
import ErrorAlert from "../components/common/ErrorAlert";

import useForm from "../hooks/useForm";
import { validateLogin } from "../utils/validators";
import useAuthStore from "../store/authStore";

function Login() {
  const navigate = useNavigate();

  const [sessionMessage, setSessionMessage] = useState("");
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  useEffect(() => {
    if (sessionStorage.getItem("sessionExpired")) {
      setSessionMessage("Your session has expired. Please login again.");

      sessionStorage.removeItem("sessionExpired");
    }
  }, []);

  const { values, handleChange } = useForm({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    clearError();

    return () => clearError();
  }, [clearError]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateLogin(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    console.log(values);
    const success = await login(values);

    if (success) {
      navigate("/");
    }
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Login to continue">
      <ErrorAlert message={error} />
      {sessionMessage && (
        <div className="mb-4 rounded-lg bg-yellow-100 p-3 text-yellow-800">
          {sessionMessage}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <AuthInput
          label="Username"
          name="username"
          value={values.username}
          onChange={handleChange}
          placeholder="Enter username"
          error={errors.username}
        />

        <PasswordInput
          label="Password"
          name="password"
          value={values.password}
          onChange={handleChange}
          error={errors.password}
        />

        <AuthButton type="submit" loading={loading}>
          Login
        </AuthButton>
      </form>

      <p className="mt-6 text-center text-sm">
        Don't have an account?
        <Link to="/signup" className="font-semibold text-blue-600">
          Sign Up
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
