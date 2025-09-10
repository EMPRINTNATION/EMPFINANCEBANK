import React, { use, useState } from "react";
import Header from "../Components/Header";
import axios from "axios";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/16/solid";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstname: "",
    middlename: "",
    lastname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dob: "",
    gender: "",
  });

  const [errors, setErrors] = useState({
    firstname: "",
    middlename: "",
    lastname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dob: "",
    gender: "",
  });

  const [msg, setMsg] = useState("");
  const [statusCode, setStatuscode] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.post(
        "http://localhost:8000/api/register",
        formData
      );

      console.log(response);
      setErrors({});
      setMsg(response.data.message);
      setStatuscode(response.status);
    } catch (error) {
      setLoading(true);
      setErrors(error.response.data.errors);
      setMsg(error.response.data.message);
      setStatuscode("");
    } finally {
      setLoading(false);
    }
  };

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    console.log(formData);
  };

  return (
    <>
      <Header />
      <main className="container mt-20">
        <form
          className="max-w-md mx-auto"
          method="post"
          onSubmit={handleSubmit}
        >
          <h1 className="text-3xl text-center font-bold">Register</h1>
          <h2
            className={`text-xl font-bold text-center ${
              statusCode === 200 ? "text-green-600" : "text-red-600"
            }`}
          >
            {msg}
          </h2>

          {/* Firstname & Middlename */}
          <div className="grid md:grid-cols-2 md:gap-6">
            {/* First Name */}
            <div className="relative z-0 w-full mb-5 group">
              <input
                type="text"
                name="firstname"
                id="firstname"
                className={`block py-2.5 px-0 w-full text-sm text-black-900 bg-transparent border-0 border-b-2 appearance-none dark:text-black  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                  errors.firstname
                    ? "dark:border-red-600"
                    : "dark:border-gray-600"
                }`}
                placeholder=" "
                onChange={handleInput}
              />
              <label
                for="firstname"
                className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                First name
              </label>
              <span className="text-red-500 text-sm">{errors.firstname}</span>
            </div>

            {/* Middle Name */}
            <div className="relative z-0 w-full mb-5 group">
              <input
                type="text"
                name="middlename"
                id="middlename"
                className={`block py-2.5 px-0 w-full text-sm text-black-900 bg-transparent border-0 border-b-2 appearance-none dark:text-black  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                  errors.middlename
                    ? "dark:border-red-600"
                    : "dark:border-gray-600"
                }`}
                placeholder=" "
                onChange={handleInput}
              />
              <label
                for="middlename"
                className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                Middle name
              </label>
              <span className="text-red-500 text-sm">{errors.middlename}</span>
            </div>
          </div>

          {/* Lastname & Phone Number */}
          <div className="grid md:grid-cols-2 md:gap-6">
            {/* Last Name */}
            <div className="relative z-0 w-full mb-5 group">
              <input
                type="text"
                name="lastname"
                id="lastname"
                className={`block py-2.5 px-0 w-full text-sm text-black-900 bg-transparent border-0 border-b-2 appearance-none dark:text-black  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                  errors.lastname
                    ? "dark:border-red-600"
                    : "dark:border-gray-600"
                }`}
                placeholder=" "
                onChange={handleInput}
              />
              <label
                for="lastname"
                className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                Last name
              </label>
              <span className="text-red-500 text-sm">{errors.lastname}</span>
            </div>

            {/* Phone Number */}
            <div className="relative z-0 w-full mb-5 group">
              <input
                type="tel"
                // pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"
                name="phone"
                id="phone"
                className={`block py-2.5 px-0 w-full text-sm text-black-900 bg-transparent border-0 border-b-2 appearance-none dark:text-black  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                  errors.phone ? "dark:border-red-600" : "dark:border-gray-600"
                }`}
                placeholder=" "
                onChange={handleInput}
              />
              <label
                for="phone"
                className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
              >
                Phone number
              </label>
              <span className="text-red-500 text-sm">{errors.phone}</span>
            </div>
          </div>

          {/* Email Address */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="email"
              name="email"
              id="email"
              className={`block py-2.5 px-0 w-full text-sm text-black-900 bg-transparent border-0 border-b-2 appearance-none dark:text-black  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                errors.email ? "dark:border-red-600" : "dark:border-gray-600"
              }`}
              placeholder=" "
              onChange={handleInput}
            />
            <label
              for="email"
              className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Email address
            </label>
            <span className="text-red-500 text-sm">{errors.email}</span>
          </div>

          {/* Password */}
          <div className="relative z-0 w-full mb-5 group">
            <span
              className="h-6 w-6 absolute top-3 right-3 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </span>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              className={`block py-2.5 px-0 w-full text-sm text-black-900 bg-transparent border-0 border-b-2 appearance-none dark:text-black  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                errors.password ? "dark:border-red-600" : "dark:border-gray-600"
              }`}
              placeholder=" "
              onChange={handleInput}
            />
            <label
              for="password"
              className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Password
            </label>
            <span className="text-red-500 text-sm">{errors.password}</span>
          </div>

          {/* Cofirm Password */}
          <div className="relative z-0 w-full mb-5 group">
            <span
              className="h-6 w-6 absolute top-3 right-3 cursor-pointer"
              onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
            >
              {showPasswordConfirm ? <EyeSlashIcon /> : <EyeIcon />}
            </span>
            <input
              type={showPasswordConfirm ? "text" : "password"}
              name="confirmPassword"
              id="confirmPassword"
              className={`block py-2.5 px-0 w-full text-sm text-black-900 bg-transparent border-0 border-b-2 appearance-none dark:text-black  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                errors.password ? "dark:border-red-600" : "dark:border-gray-600"
              }`}
              placeholder=" "
              onChange={handleInput}
            />
            <label
              for="confirmPassword"
              className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Confirm password
            </label>
            <span className="text-red-500 text-sm">{errors.password}</span>
          </div>

          {/* Date Of Birth */}
          <div className="relative z-0 w-full mb-5 group">
            <input
              type="date"
              name="dob"
              id="dob"
              className={`block py-2.5 px-0 w-full text-sm text-black-900 bg-transparent border-0 border-b-2 appearance-none dark:text-black  dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                errors.dob ? "dark:border-red-600" : "dark:border-gray-600"
              }`}
              placeholder=" "
              onChange={handleInput}
            />
            <label
              for="dob"
              className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Date Of Birth
            </label>
            <span className="text-red-500 text-sm">{errors.dob}</span>
          </div>

          {/* Gender */}
          <div className="relative z-0 w-full mb-5 group">
            <select
              name="gender"
              id="gender"
              className={`block py-2.5 px-0 w-full text-sm text-balck-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer ${
                errors.gender ? "dark:border-red-600" : "dark:border-gray-600"
              }`}
              placeholder=" "
              onChange={handleInput}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="others">Others</option>
            </select>
            <label
              for="gender"
              className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
            >
              Gender
            </label>
          </div>

          {/* Submit Botton */}
          <button
            disabled={loading}
            type="submit"
            className={`${
              loading
                ? "bg-gray-700 dark:bg-gray-600"
                : "bg-blue-700 dark:bg-blue-600"
            } text-white  hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:hover:bg-blue-700 dark:focus:ring-blue-800`}
          >
            Submit
          </button>
          <span className="text-red-500 text-sm">{errors.gender}</span>
        </form>
      </main>
    </>
  );
}
