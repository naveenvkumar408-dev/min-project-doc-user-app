import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { LuShieldCheck } from "react-icons/lu";
import { AppContext } from "../Context/AppContext";

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  const [state, setState] = useState("Sign up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === "Sign up") {
        const { data } = await axios.post(`${backendUrl}/api/user/register`, {
          name,
          password,
          email,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/user/login`, {
          password,
          email,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/my-profile");
    }
  }, [token, navigate]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-8">
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-md card-surface p-7 sm:p-9 shadow-sm"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark mb-4">
          <LuShieldCheck className="w-4 h-4 text-primary" />
          <span>Patient Portal</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-ink">
          {state === "Sign up" ? "Create Account" : "Welcome Back"}
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Please {state === "Sign up" ? "sign up" : "log in"} to book and manage
          your doctor appointments.
        </p>

        <div className="mt-6 flex flex-col gap-4 text-sm">
          {state === "Sign up" && (
            <div>
              <label
                htmlFor="auth-name"
                className="block font-semibold text-ink mb-1.5"
              >
                Full Name
              </label>
              <input
                id="auth-name"
                className="input-field"
                type="text"
                placeholder="Enter your full name"
                onChange={(e) => setName(e.target.value)}
                value={name}
                required
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block font-semibold text-ink mb-1.5"
            >
              Email
            </label>
            <input
              id="auth-email"
              className="input-field"
              type="email"
              placeholder="name@example.com"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block font-semibold text-ink mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                className="input-field pr-11"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide Password" : "Show Password"}
                title={showPassword ? "Hide Password" : "Show Password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-primary transition-colors"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-3 mt-2 text-sm">
            {state === "Sign up" ? "Create Account" : "Login"}
          </button>
        </div>

        <div className="mt-6 pt-5 border-t border-border text-center text-sm text-muted">
          {state === "Sign up" ? (
            <p>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setState("Login")}
                className="font-semibold text-primary-dark hover:text-primary underline underline-offset-4"
              >
                Login here
              </button>
            </p>
          ) : (
            <p>
              Create a new account?{" "}
              <button
                type="button"
                onClick={() => setState("Sign up")}
                className="font-semibold text-primary-dark hover:text-primary underline underline-offset-4"
              >
                Click here
              </button>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;
