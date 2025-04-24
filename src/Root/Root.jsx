import React from "react";
import { Outlet, useNavigation } from "react-router";
import { ToastContainer } from 'react-toastify';
import './Root.css'
import Footer from '../Components/Footer/Footer'
import Navbar from "../Components/Navbar/Navbar";

const Root = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === 'loading';
  return (
    <div className="mx-auto bg-white plus-jakarta-font">
      <Navbar></Navbar>
      <div className="px-8 md:px-16">

      <ToastContainer />
        <div className="flex items-center justify-center mt-8">
        {isLoading && ( <span class="loading loading-bars loading-xl text-black"></span>
)}
        </div>

        <Outlet></Outlet>
      </div>
        <Footer></Footer>
    </div>
  );
};

export default Root;
