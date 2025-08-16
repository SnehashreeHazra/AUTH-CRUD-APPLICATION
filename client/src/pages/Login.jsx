import React, { useContext, useState } from "react";
import loginLogo from "../assets/logo.svg";
import personIcon from "../assets/person_icon.svg";
import mailIcon from "../assets/mail_icon.svg";
import lockIcon from "../assets/lock_icon.svg";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";

const Login = () => {
  const [state, setState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();

      axios.defaults.withCredentials = true;

      if (state === "Login") {
        const { data } = await axios.post(backendUrl + "/api/auth/login", {
          email,
          password,
        });

        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/auth/register", {
          name,
          email,
          password,
        });

        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Something went wrong"
      );
    }
  };
  useEffect(() => {
    setEmail("");
    setPassword("");
    setName("");
  }, [state]);

  return (
    <div className="login">
      <img
        onClick={() => navigate("/")}
        className="login_logo"
        src={loginLogo}
        alt=""
      />
      <div className="login_form_container">
        <h2>{state === "Sign Up" ? "Create Account" : "Login"}</h2>
        <p style={{ marginBottom: "20px", marginTop: "10px" }}>
          {state === "Sign Up"
            ? "Create your account"
            : "Login to your account"}
        </p>
        <form onSubmit={onSubmitHandler}>
          {state === "Sign Up" && (
            <div className="form_group">
              <img src={personIcon} alt="" />
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Full Name"
                required
              />
            </div>
          )}

          <div className="form_group">
            <img src={mailIcon} alt="" />
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              placeholder="Email ID"
              required
            />
          </div>
          <div className="form_group">
            <img src={lockIcon} alt="" />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              minLength={6}
              type="password"
              placeholder="Password"
              required
            />
          </div>
          <p
            className="forgot_password"
            onClick={() => navigate("/reset-password")}
          >
            Forgot Password ?
          </p>
          <button type="submit" className="sign_up_btn">
            {state}
          </button>
        </form>
        {state === "Sign Up" ? (
          <p className="have_account">
            Already have an account?{" "}
            <span onClick={() => setState("Login")}>Login here</span>
          </p>
        ) : (
          <p className="have_account">
            Don't have an account?{" "}
            <span onClick={() => setState("Sign Up")}>Sign Up</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
