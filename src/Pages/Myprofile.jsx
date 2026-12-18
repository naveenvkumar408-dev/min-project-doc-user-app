import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  LuCalendar,
  LuMail,
  LuMapPin,
  LuPencil,
  LuPhone,
  LuSave,
  LuUpload,
  LuUser,
} from "react-icons/lu";
import { AppContext } from "../Context/AppContext";
import { assets } from "../assets/assets";

const Myprofile = () => {
  const { userData, setUserData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);
  const navigate = useNavigate();

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();

      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(userData.address));
      formData.append("gender", userData.gender);
      formData.append("dob", userData.dob);

      image && formData.append("image", image);

      const { data } = await axios.post(
        `${backendUrl}/api/user/update-profile`,
        formData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    userData && (
      <div className="max-w-3xl mx-auto py-4">
        <div className="card-surface p-6 sm:p-8">
          {/* Top Profile Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-border">
            <div className="flex items-center gap-5">
              {isEdit ? (
                <label
                  htmlFor="image"
                  className="relative inline-block cursor-pointer group shrink-0"
                >
                  <img
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-4 ring-accent-light opacity-80 group-hover:opacity-65 transition-opacity"
                    src={image ? URL.createObjectURL(image) : userData.image}
                    alt={userData.name}
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    {image ? null : (
                      <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-md">
                        {assets.upload_icon ? (
                          <LuUpload className="w-5 h-5" />
                        ) : null}
                      </span>
                    )}
                  </span>
                  <input
                    onChange={(e) => setImage(e.target.files[0])}
                    type="file"
                    id="image"
                    accept="image/*"
                    hidden
                  />
                </label>
              ) : (
                <img
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-4 ring-accent-light shrink-0"
                  src={userData.image}
                  alt={userData.name}
                />
              )}

              <div className="flex-1 min-w-0">
                <span className="inline-block rounded-full bg-accent-light px-3 py-0.5 text-xs font-semibold text-primary-dark">
                  Patient Profile
                </span>
                {isEdit ? (
                  <input
                    className="input-field mt-2 text-lg font-bold max-w-xs"
                    type="text"
                    value={userData.name}
                    onChange={(e) =>
                      setUserData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    aria-label="Full Name"
                  />
                ) : (
                  <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-ink truncate">
                    {userData.name}
                  </h1>
                )}
              </div>
            </div>

            <div className="shrink-0">
              {isEdit ? (
                <button
                  type="button"
                  className="btn-primary px-6 py-2.5"
                  onClick={updateUserProfileData}
                >
                  <LuSave className="w-4 h-4" />
                  <span>Save Information</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-outline-emerald px-6 py-2.5"
                  onClick={() => setIsEdit(true)}
                >
                  <LuPencil className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>

          {/* Contact Information */}
          <div className="py-6 border-b border-border">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted mb-4">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-y-4 gap-x-4 text-sm items-start">
              <p className="font-semibold text-ink flex items-center gap-2">
                <LuMail className="w-4 h-4 text-primary" />
                <span>Email id</span>
              </p>
              <p className="text-primary-dark font-medium break-all">
                {userData.email}
              </p>

              <p className="font-semibold text-ink flex items-center gap-2">
                <LuPhone className="w-4 h-4 text-primary" />
                <span>Phone</span>
              </p>
              {isEdit ? (
                <input
                  className="input-field max-w-xs"
                  type="text"
                  value={userData.phone}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  aria-label="Phone number"
                />
              ) : (
                <p className="text-primary-dark font-medium">{userData.phone}</p>
              )}

              <p className="font-semibold text-ink flex items-center gap-2">
                <LuMapPin className="w-4 h-4 text-primary" />
                <span>Address</span>
              </p>
              {isEdit ? (
                <div className="flex flex-col gap-2 max-w-sm">
                  <input
                    className="input-field"
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value },
                      }))
                    }
                    value={userData.address.line1}
                    type="text"
                    placeholder="Address Line 1"
                  />
                  <input
                    className="input-field"
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value },
                      }))
                    }
                    value={userData.address.line2}
                    type="text"
                    placeholder="Address Line 2"
                  />
                </div>
              ) : (
                <p className="text-muted leading-relaxed">
                  {userData.address.line1}
                  <br />
                  {userData.address.line2}
                </p>
              )}
            </div>
          </div>

          {/* Basic Information */}
          <div className="pt-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-muted mb-4">
              Basic Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-y-4 gap-x-4 text-sm items-center">
              <p className="font-semibold text-ink flex items-center gap-2">
                <LuUser className="w-4 h-4 text-primary" />
                <span>Gender</span>
              </p>
              {isEdit ? (
                <select
                  className="input-field max-w-[160px]"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, gender: e.target.value }))
                  }
                  value={userData.gender}
                  aria-label="Gender"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <p className="text-muted">{userData.gender}</p>
              )}

              <p className="font-semibold text-ink flex items-center gap-2">
                <LuCalendar className="w-4 h-4 text-primary" />
                <span>Date of Birth</span>
              </p>
              {isEdit ? (
                <input
                  className="input-field max-w-[180px]"
                  type="date"
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, dob: e.target.value }))
                  }
                  value={userData.dob}
                  aria-label="Date of Birth"
                />
              ) : (
                <p className="text-muted">{userData.dob}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default Myprofile;
