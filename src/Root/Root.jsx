import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import { Outlet, useNavigation } from "react-router";
import Footer from "../Components/Footer/Footer";
import { ToastContainer } from 'react-toastify';

const Root = () => {
    const navigation = useNavigation();
    const isNavigating = Boolean(navigation.location)
  return (
    <div className="max-w-6xl mx-auto mulish-font">
      <div className="mx-auto bg-white max-w-6xl p-8">
      <ToastContainer />
        <Navbar></Navbar>
        {isNavigating && <span className="loading loading-bars loading-lg"></span>}
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;
