import React, { useContext } from "react";
import "./Navbar.css";
import navbarLogo from "../../assets/logo.svg";
import arrowIcon from "../../assets/arrow_icon.svg";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

// Capitalize first letter of user's name
const formatName = (name) =>
  name && name.trim() ? name.charAt(0).toUpperCase() + name.slice(1) : "U";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, backendUrl, setUserData, setIsLoggedin } =
    useContext(AppContext);

  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(
        backendUrl + "/api/auth/send-verify-otp"
      );

      if (data.success) {
        navigate("/email-verify");
        toast.success(data.message);
      } else {
        toast.error(data.message || "Failed to send OTP");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Something went wrong"
      );
    }
  };

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(backendUrl + "/api/auth/logout");

      if (data.success) {
        setIsLoggedin(false);
        setUserData(false);
        navigate("/");
      } else {
        toast.error(data.message || "Logout failed");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error.message ||
          "Something went wrong"
      );
    }
  };

  return (
    <div className="navbar">
      <img className="navbar_logo" src={navbarLogo} alt="App logo" />

      {userData ? (
        <div className="navbar_user_section">
          <div className="navbar_avatar">{formatName(userData.name)[0]}</div>
          <div className="navbar_menu">
            <ul>
              {!userData.isAccountVerified && (
                <li>
                  <button onClick={sendVerificationOtp}>Verify Email</button>
                </li>
              )}
              <li>
                <button onClick={logout}>Log Out</button>
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <button className="navbar_login_btn" onClick={() => navigate("/login")}>
          Login <img src={arrowIcon} alt="Arrow icon for login" />
        </button>
      )}
    </div>
  );
};

export default Navbar;
