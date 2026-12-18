import React from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuCalendarCheck,
  LuClock,
  LuShieldCheck,
  LuStethoscope,
} from "react-icons/lu";
import { assets } from "../assets/assets";

const carePillars = [
  {
    title: "Verified Medical Specialists",
    subtitle: "6+ core departments ready for online booking",
    icon: LuStethoscope,
  },
  {
    title: "7-Day Live Slot Availability",
    subtitle: "Choose convenient 15-minute consultation windows",
    icon: LuClock,
  },
  {
    title: "Unified Patient Schedule",
    subtitle: "Track visits, clinic addresses, and status in one place",
    icon: LuCalendarCheck,
  },
];

const Header = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-dark via-primary-dark to-primary text-white shadow-sm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-accent-light/15 blur-3xl"
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10 px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
            <LuShieldCheck className="w-4 h-4 shrink-0" />
            <span>Verified Healthcare Network • Instant Booking</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.14] text-white">
            Book Appointment <br className="hidden sm:block" />
            With Trusted Doctors
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              className="w-24 sm:w-28 h-auto shrink-0"
              src={assets.group_profiles}
              alt="Trusted medical specialists"
            />
            <p className="text-sm sm:text-base text-emerald-50/95 leading-relaxed max-w-md">
              Explore our network of reliable doctors and schedule your visit in
              just a few clicks.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#speciality"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-primary-dark shadow-sm transition-all duration-200 hover:bg-accent-light hover:shadow-md active:scale-[0.99]"
            >
              <span>Book appointment</span>
              <LuArrowRight className="w-4 h-4" />
            </a>
            <Link
              to="/doctors"
              onClick={() => scrollTo(0, 0)}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:bg-white/20"
            >
              <LuCalendarCheck className="w-4 h-4" />
              <span>Browse Doctors</span>
            </Link>
          </div>
        </div>

        {/* Right Emerald-Matched Summary Panel */}
        <div className="lg:col-span-5 w-full">
          <div className="rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md p-5 sm:p-6 shadow-lg">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">
                  Care Scheduling
                </p>
                <p className="text-base font-bold text-white mt-0.5">
                  Seamless Appointment Flow
                </p>
              </div>
              <span className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0">
                <LuShieldCheck className="w-5 h-5" />
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              {carePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl bg-white/10 border border-white/10 p-3.5"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white text-primary-dark flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {pillar.title}
                      </p>
                      <p className="text-xs text-emerald-50/90 mt-0.5 leading-relaxed">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
