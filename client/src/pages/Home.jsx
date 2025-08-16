import React from "react";
import Navbar from "../components/Navbar/Navbar.jsx";
import Header from "../components/Header/Header.jsx";
import "./Home.css";
import BookTable from "../components/BookTable/BookTable.jsx";

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <BookTable />
    </div>
  );
};

export default Home;
