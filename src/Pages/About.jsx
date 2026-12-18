import React from "react";
import { LuClock, LuHeartPulse, LuMapPin } from "react-icons/lu";
import { assets } from "../assets/assets";

const highlights = [
  {
    title: "Efficiency",
    description:
      "Streamlined appointment scheduling that fits effortlessly into your daily routine.",
    icon: LuClock,
  },
  {
    title: "Convenience",
    description:
      "Direct access to a curated network of trusted healthcare professionals near you.",
    icon: LuMapPin,
  },
  {
    title: "Personalization",
    description:
      "Tailored recommendations and timely reminders to help you stay on top of your health.",
    icon: LuHeartPulse,
  },
];

const About = () => {
  return (
    <div className="py-4">
      <div className="text-center max-w-2xl mx-auto pt-4">
        <span className="inline-block rounded-full bg-accent-light px-3.5 py-1 text-xs font-semibold text-primary-dark">
          Our Story
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-ink">
          ABOUT <span className="text-primary">US</span>
        </h1>
      </div>

      <div className="my-10 card-surface p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-10">
        <img
          className="w-full lg:max-w-[400px] rounded-2xl object-cover border border-border"
          src={assets.about_image}
          alt="Prescripto medical professionals"
        />

        <div className="flex flex-col justify-center gap-5 text-sm sm:text-base text-muted leading-relaxed">
          <p>
            Welcome to Prescripto, your trusted partner in managing your
            healthcare needs conveniently and efficiently. At Prescripto, we
            understand the challenges individuals face when scheduling doctor
            appointments and organizing their health care.
          </p>
          <p>
            Prescripto is committed to excellence in healthcare technology. We
            continuously strive to enhance our platform, integrating thoughtful
            innovations to improve patient experience and deliver reliable care.
            Whether you are booking your first visit or managing ongoing
            consultations, Prescripto is here to support you every step of the
            way.
          </p>

          <div className="rounded-2xl bg-accent-light/40 border border-accent-light p-5 mt-1">
            <h2 className="text-base font-bold text-primary-dark">Our Vision</h2>
            <p className="mt-1.5 text-sm text-ink/85 leading-relaxed">
              Our vision at Prescripto is to create a seamless healthcare
              experience for every patient. We aim to bridge the gap between
              individuals and trusted healthcare providers, making it easier to
              access the care you need, when you need it.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-14 mb-10">
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-ink">
            WHY <span className="text-primary">CHOOSE US</span>
          </h2>
          <p className="mt-1 text-sm text-muted">
            Built around clarity, trust, and compassionate patient experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group card-surface p-7 sm:p-8 flex flex-col gap-4 transition-all duration-300 hover:bg-primary hover:border-primary hover:text-white hover:-translate-y-1 hover:shadow-md cursor-pointer"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent-light/70 text-primary flex items-center justify-center transition-colors group-hover:bg-white/20 group-hover:text-white">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-ink group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed group-hover:text-emerald-50 transition-colors">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
