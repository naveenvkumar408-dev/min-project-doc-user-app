import React from "react";
import { LuBriefcase, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div className="py-4">
      <div className="text-center max-w-2xl mx-auto pt-4">
        <span className="inline-block rounded-full bg-accent-light px-3.5 py-1 text-xs font-semibold text-primary-dark">
          We Are Here to Help
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-ink">
          CONTACT <span className="text-primary">US</span>
        </h1>
      </div>

      <div className="my-10 max-w-5xl mx-auto card-surface p-6 sm:p-10 flex flex-col md:flex-row items-center gap-10 mb-14">
        <img
          className="w-full md:max-w-[380px] rounded-2xl object-cover border border-border"
          src={assets.contact_image}
          alt="Prescripto medical clinic consultation"
        />

        <div className="flex-1 flex flex-col justify-center items-start gap-6 text-sm w-full">
          <div>
            <h2 className="text-lg font-bold text-ink">Our Office</h2>
            <div className="mt-4 flex flex-col gap-3.5 text-muted">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-accent-light/65 text-primary flex items-center justify-center shrink-0">
                  <LuMapPin className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-medium text-ink">Address</p>
                  <p>577501 Chitradurga, Karnataka</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-accent-light/65 text-primary flex items-center justify-center shrink-0">
                  <LuPhone className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-medium text-ink">Phone</p>
                  <p>+91 80 2345 6789</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-xl bg-accent-light/65 text-primary flex items-center justify-center shrink-0">
                  <LuMail className="w-4 h-4" />
                </span>
                <div>
                  <p className="font-medium text-ink">Email</p>
                  <p>prescripto@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full pt-5 border-t border-border">
            <div className="flex items-center gap-2.5 text-ink font-bold text-lg">
              <LuBriefcase className="w-5 h-5 text-primary" />
              <h2>Careers at PRESCRIPTO</h2>
            </div>
            <p className="mt-2 text-muted leading-relaxed">
              Learn more about our teams and open roles across engineering,
              clinical operations, and patient support.
            </p>
            <button type="button" className="btn-outline-emerald mt-5 px-7 py-3">
              Explore Jobs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
