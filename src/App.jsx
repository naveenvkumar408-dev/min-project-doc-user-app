import React from "react";
import { Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Doctors from "./Pages/Doctors";
import Login from "./Pages/Login";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Myprofile from "./Pages/Myprofile";
import Myappointments from "./Pages/Myappointments";
import Appointments from "./Pages/Appointments";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink">
      <ToastContainer position="top-right" autoClose={3000} theme="light" />
      <Navbar />
      <main className="flex-1 w-full max-w-[1520px] mx-auto px-3 sm:px-4 lg:px-5 py-5 sm:py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:speciality" element={<Doctors />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/my-profile" element={<Myprofile />} />
          <Route path="/my-appointments" element={<Myappointments />} />
          <Route path="/appointment/:docId" element={<Appointments />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
