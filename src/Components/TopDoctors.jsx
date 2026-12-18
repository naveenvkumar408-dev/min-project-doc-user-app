import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { AppContext } from "../Context/AppContext";
import DoctorCard from "./DoctorCard";

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  return (
    <section className="py-10 sm:py-12">
      <div className="text-center max-w-xl mx-auto">
        <span className="inline-block rounded-full bg-accent-light px-3.5 py-1 text-xs font-semibold text-primary-dark tracking-wide">
          Featured Specialists
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-ink">
          Top Doctors to Book
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed">
          Simply browse through our extensive list of trusted doctors and book
          an appointment with confidence.
        </p>
      </div>

      {doctors.length > 0 ? (
        <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {doctors.slice(0, 10).map((item) => (
            <DoctorCard key={item._id} doctor={item} />
          ))}
        </div>
      ) : (
        <div className="mt-9 card-surface p-10 text-center text-sm text-muted">
          Loading trusted doctors...
        </div>
      )}

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={() => {
            navigate("/doctors");
            scrollTo(0, 0);
          }}
          className="btn-outline-emerald px-8 py-3"
        >
          <span>View All Doctors</span>
          <LuArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default TopDoctors;
