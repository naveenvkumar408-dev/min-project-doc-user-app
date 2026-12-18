import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuStethoscope } from "react-icons/lu";
import { AppContext } from "../Context/AppContext";

const DoctorCard = ({ doctor }) => {
  const { currencySymbol } = useContext(AppContext);

  return (
    <Link
      to={`/appointment/${doctor._id}`}
      onClick={() => scrollTo(0, 0)}
      className="group card-surface overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-secondary/70 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3.6] bg-gradient-to-b from-accent-light/45 to-surface overflow-hidden">
        <img
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          src={doctor.image}
          alt={doctor.name}
          loading="lazy"
        />
        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs border ${
            doctor.available
              ? "bg-white/95 text-primary-dark border-accent-light"
              : "bg-white/95 text-muted border-border"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              doctor.available ? "bg-secondary" : "bg-muted"
            }`}
          />
          {doctor.available ? "Available" : "Not Available"}
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-ink group-hover:text-primary-dark transition-colors line-clamp-1">
            {doctor.name}
          </h3>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-muted">
            <LuStethoscope className="w-3.5 h-3.5 text-primary shrink-0" />
            <span className="truncate">{doctor.speciality}</span>
          </p>
          {(doctor.degree || doctor.experience) && (
            <p className="mt-1.5 text-xs text-muted/90 truncate">
              {[doctor.degree, doctor.experience].filter(Boolean).join(" • ")}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-border/80 flex items-center justify-between text-xs">
          {doctor.fees !== undefined ? (
            <span className="font-semibold text-ink">
              {currencySymbol} {doctor.fees}
              <span className="font-normal text-muted"> / visit</span>
            </span>
          ) : (
            <span className="text-muted">Consultation</span>
          )}
          <span className="inline-flex items-center gap-1 font-semibold text-primary-dark group-hover:gap-1.5 transition-all">
            <span>Book</span>
            <LuArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default DoctorCard;
