import React, { useContext, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  LuCircleCheck,
  LuSearch,
  LuSlidersHorizontal,
  LuX,
} from "react-icons/lu";
import { AppContext } from "../Context/AppContext";
import { specialityData } from "../assets/assets";
import DoctorCard from "../Components/DoctorCard";

const Doctors = () => {
  const { speciality } = useParams();
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  const [showFilter, setShowFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const filterDoc = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return doctors.filter((doc) => {
      const matchesSpeciality = speciality ? doc.speciality === speciality : true;
      const matchesAvailability = availableOnly ? Boolean(doc.available) : true;
      const matchesSearch = query
        ? doc.name?.toLowerCase().includes(query) ||
          doc.speciality?.toLowerCase().includes(query) ||
          doc.degree?.toLowerCase().includes(query)
        : true;
      return matchesSpeciality && matchesAvailability && matchesSearch;
    });
  }, [doctors, speciality, availableOnly, searchQuery]);

  const resetFilters = () => {
    setSearchQuery("");
    setAvailableOnly(false);
    if (speciality) {
      navigate("/doctors");
    }
  };

  const hasActiveFilters = Boolean(speciality || searchQuery.trim() || availableOnly);

  return (
    <div className="py-2">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
        <div>
          <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
            Specialist Directory
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold text-ink">
            {speciality ? `${speciality} Specialists` : "All Trusted Doctors"}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Browse through our extensive list of verified medical professionals.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-ink shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-secondary" />
          <span>
            {filterDoc.length} {filterDoc.length === 1 ? "Doctor" : "Doctors"} Found
          </span>
        </div>
      </div>

      {/* Search & Quick Filter Bar */}
      <div className="mt-6 card-surface p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <LuSearch className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search doctors by name, speciality, or degree..."
            aria-label="Search doctors"
            className="input-field pl-10 pr-9"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
            >
              <LuX className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => setAvailableOnly((prev) => !prev)}
            aria-pressed={availableOnly}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
              availableOnly
                ? "border-primary bg-accent-light/70 text-primary-dark"
                : "border-border bg-white text-ink/80 hover:border-secondary"
            }`}
          >
            <LuCircleCheck
              className={`w-4 h-4 ${availableOnly ? "text-primary" : "text-muted"}`}
            />
            <span>Available Only</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFilter((prev) => !prev)}
            className={`lg:hidden inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
              showFilter
                ? "border-primary bg-primary text-white"
                : "border-border bg-white text-ink hover:border-secondary"
            }`}
          >
            <LuSlidersHorizontal className="w-4 h-4" />
            <span>Specialities</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-medium text-primary-dark hover:bg-accent-light/40 transition-colors"
            >
              <LuX className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row items-start gap-6 mt-6">
        {/* Speciality Filter Sidebar */}
        <aside
          className={`w-full lg:w-64 shrink-0 card-surface p-4 ${
            showFilter ? "block" : "hidden lg:block"
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider text-muted px-2 mb-3">
            Filter by Speciality
          </p>
          <div className="flex flex-col gap-1.5 text-sm">
            <button
              type="button"
              onClick={() => {
                navigate("/doctors");
                setShowFilter(false);
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between ${
                !speciality
                  ? "bg-accent-light/70 border-secondary/60 text-primary-dark font-semibold"
                  : "bg-white border-transparent text-ink/80 hover:bg-surface hover:border-border"
              }`}
            >
              <span>All Specialities</span>
              {!speciality && <span className="w-2 h-2 rounded-full bg-primary" />}
            </button>

            {specialityData.map((item) => {
              const isSelected = speciality === item.speciality;
              return (
                <button
                  key={item.speciality}
                  type="button"
                  onClick={() => {
                    if (isSelected) {
                      navigate("/doctors");
                    } else {
                      navigate(`/doctors/${item.speciality}`);
                    }
                    setShowFilter(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-accent-light/70 border-secondary/60 text-primary-dark font-semibold"
                      : "bg-white border-transparent text-ink/80 hover:bg-surface hover:border-border"
                  }`}
                >
                  <span>{item.speciality}</span>
                  {isSelected && <span className="w-2 h-2 rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Doctor Cards Grid */}
        <div className="flex-1 w-full">
          {filterDoc.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
              {filterDoc.map((item) => (
                <DoctorCard key={item._id} doctor={item} />
              ))}
            </div>
          ) : (
            <div className="card-surface p-12 text-center">
              <p className="text-base font-semibold text-ink">
                No doctors match your current criteria
              </p>
              <p className="mt-1.5 text-sm text-muted">
                Try clearing your search or choosing a different speciality.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-outline-emerald mt-5"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
