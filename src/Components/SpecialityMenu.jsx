import React from "react";
import { Link } from "react-router-dom";
import {
  LuActivity,
  LuBaby,
  LuBrain,
  LuHeartHandshake,
  LuSparkles,
  LuStethoscope,
} from "react-icons/lu";
import { specialityData } from "../assets/assets";

const specialityIconMap = {
  "General physician": LuStethoscope,
  Gynecologist: LuHeartHandshake,
  Dermatologist: LuSparkles,
  Pediatricians: LuBaby,
  Neurologist: LuBrain,
  Gastroenterologist: LuActivity,
};

const SpecialityMenu = () => {
  return (
    <section className="py-14 sm:py-16" id="speciality">
      <div className="text-center max-w-xl mx-auto">
        <span className="inline-block rounded-full bg-accent-light px-3.5 py-1 text-xs font-semibold text-primary-dark tracking-wide">
          Medical Departments
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-ink">
          Find By Speciality
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
          Explore our network of reliable doctors and schedule your visit in
          just a few clicks.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {specialityData.map((item, index) => {
          const IconComponent =
            specialityIconMap[item.speciality] || LuStethoscope;
          return (
            <Link
              key={index}
              to={`/doctors/${item.speciality}`}
              onClick={() => scrollTo(0, 0)}
              className="group card-surface flex flex-col items-center justify-center text-center gap-3.5 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-secondary hover:shadow-md"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent-light/65 text-primary flex items-center justify-center transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                <IconComponent className="w-7 h-7" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-ink group-hover:text-primary-dark transition-colors">
                {item.speciality}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default SpecialityMenu;
