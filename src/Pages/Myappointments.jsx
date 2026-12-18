import React, { useCallback, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  LuCalendar,
  LuCircleCheck,
  LuCircleX,
  LuClock,
  LuCreditCard,
  LuMapPin,
} from "react-icons/lu";
import { AppContext } from "../Context/AppContext";

const months = [
  " ",
  "Jan",
  "Feb",
  "March",
  "April",
  "May",
  "June",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const Myappointments = () => {
  const { backendUrl, token, getDoctorsData, currencySymbol } =
    useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_");
    return `${dateArray[0]} ${months[Number(dateArray[1])]} ${dateArray[2]}`;
  };

  const getUserAppointments = useCallback(async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/user/appointments`, {
        headers: { token },
      });

      if (data.success) {
        setAppointments(data.appointments.reverse());
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }, [backendUrl, token]);

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancel-appointment`,
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        getUserAppointments();
        getDoctorsData();
        navigate("/doctors");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  function payOnline() {
    toast.warn("Online payment feature will be implemented later.");
  }

  useEffect(() => {
    if (token) {
      getUserAppointments();
    }
  }, [token, getUserAppointments]);

  return (
    <div className="py-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-border">
        <div>
          <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-semibold text-primary-dark">
            Patient Schedule
          </span>
          <h1 className="mt-2.5 text-2xl sm:text-3xl font-bold text-ink">
            My Appointments
          </h1>
          <p className="mt-1 text-sm text-muted">
            Review your scheduled visits, clinic details, and payment status.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-ink">
          <LuCalendar className="w-4 h-4 text-primary" />
          <span>
            {appointments.length}{" "}
            {appointments.length === 1 ? "Appointment" : "Appointments"}
          </span>
        </span>
      </div>

      {appointments.length > 0 ? (
        <div className="mt-6 flex flex-col gap-4">
          {appointments.map((item, index) => (
            <div
              key={item._id || index}
              className="card-surface p-5 sm:p-6 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between transition-shadow hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row gap-5 flex-1 w-full">
                <img
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover object-top bg-accent-light/40 border border-border shrink-0"
                  src={item.docData.image}
                  alt={item.docData.name}
                />

                <div className="flex-1 text-sm">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-lg font-bold text-ink">
                      {item.docData.name}
                    </h2>
                    <span className="rounded-full bg-accent-light/70 px-2.5 py-0.5 text-xs font-semibold text-primary-dark">
                      {item.docData.speciality}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start gap-2 text-muted text-xs sm:text-sm">
                    <LuMapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-ink/85">Clinic Address</p>
                      <p>{item.docData.address.line1}</p>
                      <p>{item.docData.address.line2}</p>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-surface border border-border px-3 py-1.5 font-medium text-ink">
                      <LuClock className="w-3.5 h-3.5 text-primary" />
                      <span>
                        {slotDateFormat(item.slotDate)} | {item.slotTime}
                      </span>
                    </span>
                    {item.amount !== undefined && (
                      <span className="inline-flex items-center rounded-xl bg-surface border border-border px-3 py-1.5 font-semibold text-primary-dark">
                        Fee: {currencySymbol} {item.amount}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-52 shrink-0">
                {!item.cancelled && !item.payment && !item.isCompleted && (
                  <button
                    type="button"
                    onClick={payOnline}
                    className="btn-primary w-full py-2.5 px-4 text-xs sm:text-sm"
                  >
                    <LuCreditCard className="w-4 h-4" />
                    <span>Pay Online</span>
                  </button>
                )}

                {!item.cancelled && !item.isCompleted && (
                  <button
                    type="button"
                    onClick={() => cancelAppointment(item._id)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-muted transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                  >
                    <LuCircleX className="w-4 h-4" />
                    <span>Cancel Appointment</span>
                  </button>
                )}

                {item.cancelled && !item.isCompleted && (
                  <div className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-600">
                    <LuCircleX className="w-4 h-4" />
                    <span>Appointment Cancelled</span>
                  </div>
                )}

                {item.isCompleted && (
                  <div className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-accent-light bg-accent-light/55 px-4 py-2.5 text-xs sm:text-sm font-semibold text-primary-dark">
                    <LuCircleCheck className="w-4 h-4 text-primary" />
                    <span>Completed</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 card-surface p-12 text-center">
          <p className="text-base font-semibold text-ink">
            No appointments scheduled yet
          </p>
          <p className="mt-1.5 text-sm text-muted">
            Find a verified specialist and book your first consultation in minutes.
          </p>
          <button
            type="button"
            onClick={() => navigate("/doctors")}
            className="btn-primary mt-6"
          >
            Browse Doctors
          </button>
        </div>
      )}
    </div>
  );
};

export default Myappointments;
