import React, { useContext, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  LuArrowLeft,
  LuCalendar,
  LuClock,
  LuInfo,
  LuMapPin,
  LuStethoscope,
} from "react-icons/lu";
import { AppContext } from "../Context/AppContext";
import { assets } from "../assets/assets";
import DoctorCard from "../Components/DoctorCard";

const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const Appointments = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
    useContext(AppContext);
  const navigate = useNavigate();

  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const docInfo = useMemo(
    () => doctors.find((doc) => doc._id === docId) || null,
    [doctors, docId]
  );

  const docSlots = useMemo(() => {
    if (!docInfo) return [];

    const slotsByDay = [];
    const today = new Date();
    const bookedSlots = docInfo.slots_booked || {};

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      const endTime = new Date(today);
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }
      currentDate.setSeconds(0, 0);

      const timeSlots = [];

      while (currentDate < endTime) {
        const formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        const day = currentDate.getDate();
        const month = currentDate.getMonth() + 1;
        const year = currentDate.getFullYear();

        const slotDate = `${day}_${month}_${year}`;
        const isSlotAvailable = !(
          bookedSlots[slotDate] && bookedSlots[slotDate].includes(formattedTime)
        );

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          });
        }

        currentDate.setMinutes(currentDate.getMinutes() + 15);
      }

      slotsByDay.push({
        dayDate: new Date(
          today.getFullYear(),
          today.getMonth(),
          today.getDate() + i
        ),
        slots: timeSlots,
      });
    }

    return slotsByDay;
  }, [docInfo]);

  const relatedDoctors = useMemo(() => {
    if (!docInfo) return [];
    return doctors
      .filter(
        (doc) => doc.speciality === docInfo.speciality && doc._id !== docId
      )
      .slice(0, 4);
  }, [doctors, docInfo, docId]);

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Login to Book Apointment");
      return navigate("/login");
    }

    const selectedDay = docSlots[slotIndex];
    if (!selectedDay || selectedDay.slots.length === 0) {
      return toast.warn("No slots available for this day");
    }

    if (!slotTime) {
      return toast.warn("Please select a time slot");
    }

    try {
      const date = selectedDay.slots[0].datetime;
      const day = date.getDate();
      const month = date.getMonth() + 1;
      const year = date.getFullYear();

      const slotDate = `${day}_${month}_${year}`;

      const { data } = await axios.post(
        `${backendUrl}/api/user/book-appointment`,
        { docId, slotDate, slotTime },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  if (!docInfo) {
    return (
      <div className="card-surface p-12 text-center text-sm text-muted my-6">
        Loading doctor profile and booking schedule...
      </div>
    );
  }

  const activeDayObj = docSlots[slotIndex];
  const activeDayDate = activeDayObj?.dayDate;
  const activeSlots = activeDayObj?.slots || [];

  return (
    <div className="py-2">
      <Link
        to="/doctors"
        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted hover:text-primary-dark transition-colors mb-5"
      >
        <LuArrowLeft className="w-4 h-4" />
        <span>Back to All Doctors</span>
      </Link>

      {/* Doctor Profile Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-4 rounded-2xl border border-border bg-gradient-to-b from-accent-light/60 to-white overflow-hidden relative flex items-end justify-center min-h-[280px] sm:min-h-[340px]">
          <img
            className="w-full h-full max-h-[380px] object-cover object-top"
            src={docInfo.image}
            alt={docInfo.name}
          />
          <span
            className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-xs border ${
              docInfo.available
                ? "bg-white/95 text-primary-dark border-accent-light"
                : "bg-white/95 text-muted border-border"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                docInfo.available ? "bg-secondary" : "bg-muted"
              }`}
            />
            {docInfo.available ? "Available" : "Not Available"}
          </span>
        </div>

        <div className="lg:col-span-8 card-surface p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-bold text-ink">
                {docInfo.name}
              </h1>
              <img
                className="w-5 h-5"
                src={assets.verified_icon}
                alt="Verified Doctor"
              />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-sm">
              <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                <LuStethoscope className="w-4 h-4 text-primary" />
                {docInfo.degree} — {docInfo.speciality}
              </span>
              <span className="inline-flex items-center rounded-full bg-accent-light/70 px-3 py-0.5 text-xs font-semibold text-primary-dark">
                {docInfo.experience}
              </span>
            </div>

            <div className="mt-6 pt-5 border-t border-border">
              <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                <LuInfo className="w-4 h-4 text-primary" />
                <span>About</span>
              </p>
              <p className="mt-2 text-sm text-muted leading-relaxed max-w-2xl">
                {docInfo.about}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-border">
            {docInfo.address && (
              <div className="rounded-xl bg-surface border border-border px-4 py-3.5 flex items-start gap-3">
                <LuMapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm">
                  <p className="font-semibold text-ink">Clinic Location</p>
                  <p className="text-muted mt-0.5">
                    {docInfo.address.line1}
                    {docInfo.address.line2 ? `, ${docInfo.address.line2}` : ""}
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-xl bg-accent-light/35 border border-accent-light px-4 py-3.5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-primary-dark">
                  Appointment Fee
                </p>
                <p className="text-xs text-muted mt-0.5">Standard consultation</p>
              </div>
              <p className="text-xl font-bold text-primary-dark">
                {currencySymbol} {docInfo.fees}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Interface */}
      <div className="mt-8 card-surface p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-border">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-ink">
              Booking Slots
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Choose a convenient day and 15-minute time slot for your visit.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-dark">
            <LuCalendar className="w-4 h-4" />
            <span>Next 7 Days</span>
          </span>
        </div>

        {/* Date Selector */}
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
            1. Select Date
          </p>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-1">
            {docSlots.map((item, index) => {
              const isSelected = slotIndex === index;
              const dateObj = item.dayDate;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => {
                    setSlotIndex(index);
                    setSlotTime("");
                  }}
                  className={`min-w-[78px] py-3.5 px-3 rounded-2xl border transition-all flex flex-col items-center gap-0.5 shrink-0 ${
                    isSelected
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-white text-ink border-border hover:border-secondary hover:bg-accent-light/25"
                  }`}
                >
                  <span
                    className={`text-[11px] font-semibold uppercase ${
                      isSelected ? "text-accent-light" : "text-muted"
                    }`}
                  >
                    {daysOfWeek[dateObj.getDay()]}
                  </span>
                  <span className="text-lg font-bold leading-tight">
                    {dateObj.getDate()}
                  </span>
                  <span
                    className={`text-[11px] ${
                      isSelected ? "text-emerald-50" : "text-muted"
                    }`}
                  >
                    {monthNames[dateObj.getMonth()]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slot Selector */}
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3 flex items-center gap-1.5">
            <LuClock className="w-3.5 h-3.5 text-primary" />
            <span>2. Select Time Slot</span>
          </p>

          {activeSlots.length > 0 ? (
            <div className="flex flex-wrap gap-2.5">
              {activeSlots.map((item, index) => {
                const isSelected = item.time === slotTime;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSlotTime(item.time)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                      isSelected
                        ? "bg-primary text-white border-primary shadow-xs"
                        : "bg-white text-ink/85 border-border hover:border-secondary hover:text-primary-dark hover:bg-accent-light/30"
                    }`}
                  >
                    {item.time.toLowerCase()}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-surface p-5 text-sm text-muted">
              No remaining time slots for today. Please select another upcoming date.
            </div>
          )}
        </div>

        {/* Booking Action Bar */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-sm">
            {activeDayDate && slotTime ? (
              <p className="text-ink font-medium">
                Selected:{" "}
                <span className="font-bold text-primary-dark">
                  {daysOfWeek[activeDayDate.getDay()]}, {activeDayDate.getDate()}{" "}
                  {monthNames[activeDayDate.getMonth()]}
                </span>{" "}
                at{" "}
                <span className="font-bold text-primary-dark">
                  {slotTime.toLowerCase()}
                </span>
              </p>
            ) : (
              <p className="text-muted">
                Select a date and available time slot to confirm your visit.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={bookAppointment}
            className="btn-primary px-8 py-3.5 text-sm sm:text-base"
          >
            Book an Appointment
          </button>
        </div>
      </div>

      {/* Related Doctors */}
      {relatedDoctors.length > 0 && (
        <section className="mt-14">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-ink">
                Related {docInfo.speciality} Doctors
              </h2>
              <p className="text-sm text-muted mt-1">
                Explore other verified specialists in the same department.
              </p>
            </div>
            <Link
              to={`/doctors/${docInfo.speciality}`}
              onClick={() => scrollTo(0, 0)}
              className="text-xs sm:text-sm font-semibold text-primary-dark hover:text-primary transition-colors"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedDoctors.map((item) => (
              <DoctorCard key={item._id} doctor={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Appointments;
