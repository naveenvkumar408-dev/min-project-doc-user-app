import React from "react";
import { useNavigate } from "react-router-dom";
import {
  LuArrowRight,
  LuCalendarCheck,
  LuShieldCheck,
  LuSparkles,
  LuUserCheck,
} from "react-icons/lu";

const benefits = [
  { label: "Fast patient sign-up", icon: LuUserCheck },
  { label: "Instant slot confirmation", icon: LuCalendarCheck },
  { label: "Verified specialists", icon: LuShieldCheck },
];

const Banner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark to-primary text-white my-14 sm:my-18 px-6 sm:px-10 md:px-14 py-10 sm:py-14 shadow-sm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        {/* Left side */}
        <div className="flex-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1 text-xs font-medium text-white mb-4">
            <LuSparkles className="w-3.5 h-3.5" />
            <span>Quick Patient Onboarding</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
            Book Appointment
            <span className="block mt-2">With 100+ Trusted Doctors</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-emerald-50/90 max-w-lg leading-relaxed">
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

        {/* Right Emerald-Matched Highlights */}
        <div className="w-full lg:w-80 shrink-0 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-5 flex flex-col gap-3">
          {benefits.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl bg-white/10 border border-white/10 px-4 py-3"
              >
                <span className="w-8 h-8 rounded-lg bg-white text-primary-dark flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-sm font-medium text-white">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Banner;
