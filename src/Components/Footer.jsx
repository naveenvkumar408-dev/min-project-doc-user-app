import React from "react";
import { Link } from "react-router-dom";
import {
  LuHeartPulse,
  LuMail,
  LuMapPin,
  LuPhone,
  LuShieldCheck,
} from "react-icons/lu";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-white mt-16">
      <div className="max-w-[1520px] mx-auto px-3 sm:px-4 lg:px-5 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10 lg:gap-14 text-sm">
          {/* Brand Column */}
          <div>
            <Link
              to="/"
              onClick={() => scrollTo(0, 0)}
              className="inline-flex items-center gap-2.5 mb-4"
            >
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-dark to-primary text-white flex items-center justify-center shadow-xs">
                <LuHeartPulse className="w-5 h-5" />
              </span>
              <span className="font-heading text-xl font-extrabold tracking-tight text-ink">
                Docora
              </span>
            </Link>
            <p className="max-w-md text-muted leading-relaxed">
              Docora connects patients with verified medical specialists for
              effortless appointment scheduling, transparent consultation care,
              and seamless health management.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent-light/60 px-3.5 py-1.5 text-xs font-semibold text-primary-dark">
              <LuShieldCheck className="w-4 h-4 text-primary" />
              <span>Trusted Digital Healthcare Platform</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-ink mb-4">
              Company
            </h3>
            <ul className="flex flex-col gap-2.5 text-muted">
              <li>
                <Link
                  to="/"
                  onClick={() => scrollTo(0, 0)}
                  className="hover:text-primary-dark transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/doctors"
                  onClick={() => scrollTo(0, 0)}
                  className="hover:text-primary-dark transition-colors"
                >
                  All Doctors
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={() => scrollTo(0, 0)}
                  className="hover:text-primary-dark transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={() => scrollTo(0, 0)}
                  className="hover:text-primary-dark transition-colors"
                >
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-ink mb-4">
              Get In Touch
            </h3>
            <ul className="flex flex-col gap-3 text-muted">
              <li className="flex items-center gap-2.5">
                <LuPhone className="w-4 h-4 text-primary shrink-0" />
                <span>+91 80 2345 6789</span>
              </li>
              <li className="flex items-center gap-2.5">
                <LuMail className="w-4 h-4 text-primary shrink-0" />
                <span>docora@gmail.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <LuMapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>577501 Chitradurga, Karnataka</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>Copyright 2025 © Docora — All Rights Reserved.</p>
          <p className="text-muted/80">Quality care, simplified.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
