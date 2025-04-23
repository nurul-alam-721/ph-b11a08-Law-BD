import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import { Outlet, useNavigation } from "react-router";
import { ToastContainer } from 'react-toastify';
import Footer from '../Components/Footer/Footer'

const Root = () => {
    const navigation = useNavigation();
    const isNavigating = Boolean(navigation.location);
  return (
    <div className="mx-auto mulish-font">
      <div className=" bg-white px-16">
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
