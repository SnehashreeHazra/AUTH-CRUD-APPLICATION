import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  axios.defaults.withCredentials = true;

  // Ensure no trailing slash
  const backendUrl = import.meta.env.VITE_BACKEND_URL?.replace(/\/+$/, "");

  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);

 const getUserData = async () => {
  try {
    const { data } = await axios.get(`${backendUrl}/api/user/data`);
    if (data.success) {
      setUserData(data.userData);
      setIsLoggedin(true); // ✅ add this line
      return true;
    } else {
      setIsLoggedin(false); // ❗defensive fallback
      toast.error(data.message || "Failed to fetch user data.");
      return false;
    }
  } catch (error) {
    setIsLoggedin(false); // ❗fallback in error
    toast.error(
      error?.response?.data?.message || error.message || "Something went wrong"
    );
    return false;
  }
};


  const getAuthState = async () => {
  await getUserData();
};


  useEffect(() => {
    getAuthState();
  }, []);

  const value = {
    backendUrl,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
    getUserData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
