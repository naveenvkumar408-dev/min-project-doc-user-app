import React from "react";
import { useNavigate } from "react-router-dom";
import { LuArrowRight, LuSparkles } from "react-icons/lu";
import { assets } from "../assets/assets";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark to-primary text-white my-14 sm:my-18 px-6 sm:px-10 md:px-14 shadow-sm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left side */}
        <div className="flex-1 py-10 sm:py-14 lg:py-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1 text-xs font-medium text-white mb-4">
            <LuSparkles className="w-3.5 h-3.5" />
            <span>Quick Patient Onboarding</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
            Book Appointment
            <span className="block mt-2">With 100+ Trusted Doctors</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-emerald-50/90 max-w-md leading-relaxed">
            Create your free patient account to manage visits, choose flexible
            slots, and stay connected with specialists.
          </p>

          <button
            type="button"
            onClick={() => {
              navigate("/login");
              scrollTo(0, 0);
            }}
            className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-semibold text-primary-dark shadow-sm transition-all duration-200 hover:bg-accent-light hover:shadow-md active:scale-[0.99]"
          >
            <span>Create Account</span>
            <LuArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right side */}
        <div className="hidden md:flex md:w-[300px] lg:w-[360px] self-end justify-end">
          <img
            className="w-full max-w-sm h-auto object-contain object-bottom"
            src={assets.appointment_img}
            alt="Doctor ready for your consultation"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
