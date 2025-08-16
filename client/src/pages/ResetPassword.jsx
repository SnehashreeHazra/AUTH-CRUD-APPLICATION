import React, { useContext, useRef, useState } from "react";
import loginLogo from "../assets/logo.svg";
import { useNavigate } from "react-router-dom";
import mailIcon from "../assets/mail_icon.svg";
import lockIcon from "../assets/lock_icon.svg";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const ResetPassword = () => {
  const { backendUrl } = useContext(AppContext);

  axios.defaults.withCredentials = true;

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isEmailSent, setIsEmailSent] = useState("");
  const [otp, setOtp] = useState(0);
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);
  const otpRef = useRef("");
  const inputRefs = useRef([]);

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKey = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text");
    const pasteArray = paste.split("");
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/send-reset-otp",
        { email }
      );
      if (data.success) {
        toast.success(data.message);
        setIsEmailSent(true);
      } else {
        toast.error(data.message || data.error);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const onSubmitOtp = (e) => {
    e.preventDefault();
    const otpArray = inputRefs.current.map((e) => e.value);
    setOtp(otpArray.join(""));
    setIsOtpSubmitted(true);
  };

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/reset-password",
        { email, otp, newPassword }
      );
      if (data.success) {
        toast.success(data.message);
        navigate("/login");
      } else {
        toast.error(data.message || data.error);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="login">
      <img
        onClick={() => navigate("/")}
        className="login_logo"
        src={loginLogo}
        alt="App Logo"
      />

      {!isEmailSent && (
        <form onSubmit={onSubmitEmail} className="login_form_container">
          <h1>Reset Password</h1>
          <p>Enter your registered email address</p>
          <div className="form_group">
            <img src={mailIcon} alt="Mail Icon" />
            <input
              type="email"
              placeholder="Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="sign_up_btn">
            Submit
          </button>
        </form>
      )}

      {!isOtpSubmitted && isEmailSent && (
        <form onSubmit={onSubmitOtp} className="login_form_container">
          <h1>Reset Password Otp</h1>
          <p>Enter the 6-digit code sent to your email id.</p>
          <div className="otp_inputs" onPaste={handlePaste}>
            {Array(6)
              .fill(0)
              .map((_, index) => (
                <input
                  key={index}
                  type="text"
                  className="otp_input"
                  ref={(e) => (inputRefs.current[index] = e)}
                  onInput={(e) => handleInput(e, index)}
                  onKeyDown={(e) => handleKey(e, index)}
                  maxLength="1"
                  required
                />
              ))}
          </div>
          <button type="submit" className="sign_up_btn">
            Submit
          </button>
        </form>
      )}

      {isOtpSubmitted && isEmailSent && (
        <form onSubmit={onSubmitNewPassword} className="login_form_container">
          <h1>New Password</h1>
          <p>Enter the new password below</p>
          <div className="form_group">
            <img src={lockIcon} alt="Lock Icon" />
            <input
              type="password"
              placeholder="Enter New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="sign_up_btn">
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default ResetPassword;
