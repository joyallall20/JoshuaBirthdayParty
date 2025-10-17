import React, { useRef } from "react";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import GoogleLogin from "./GoogleLogin";
import toast, { Toaster } from "react-hot-toast";

const Rsvp = () => {
  const form = useRef();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // EmailJS credentials
  const SERVICE_ID = "service_64cv6pl";
  const TEMPLATE_ID_ADMIN = "template_ugcg7ql"; 
  const TEMPLATE_ID_USER = "template_lxfcq3w";  
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const sendEmail = async (data) => { // get form data
    try {
      // Send to admin
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID_ADMIN, form.current, PUBLIC_KEY);
      // Send confirmation to user
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID_USER, form.current, PUBLIC_KEY);

      // Show success toast with user's name from form
      toast.success(
        `🎉 Thank you ${data.user_name || "Guest"} for coming to the party! Confirmation email has been sent.`
      );

      reset(); // reset the form
    } catch (error) {
      console.error("❌ FAILED...", error.text);
      toast.error("❌ Failed to send RSVP. Check console for details.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Hot Toast container */}
      <Toaster position="top-right" reverseOrder={false} />

      <h2 className="text-3xl font-bold text-teal-700 mb-2 text-center">
        Kindly confirm your presence at the party.
      </h2>
      <p className="text-gray-600 text-center mb-5">
        Submit the form or simply sign in with your Google account to RSVP.
      </p>

      {/* Google Login Button */}
      <div className="mb-8">
        <GoogleLogin />
      </div>

      {/* RSVP Form */}
      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-lg max-w-md w-full">
        <form ref={form} onSubmit={handleSubmit(sendEmail)} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Full Name</label>
            <input
              type="text"
              {...register("user_name", { required: true })}
              name="user_name"
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-teal-500 focus:ring-1 focus:ring-teal-500"
              placeholder="Enter your name"
            />
            {errors.user_name && <p className="text-teal-500 text-sm">Name is required</p>}
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              {...register("user_email", { required: true })}
              name="user_email"
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-teal-500 focus:ring-1 focus:ring-teal-500"
              placeholder="Enter your email"
            />
            {errors.user_email && <p className="text-teal-500 text-sm">Email is required</p>}
          </div>

          <div>
            <label className="block font-medium mb-1">Message</label>
            <textarea
              {...register("message")}
              name="message"
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-teal-500 focus:ring-1 focus:ring-teal-500"
              placeholder="Your message..."
            />
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 text-white p-2 rounded-lg hover:bg-teal-700 transition"
          >
            Submit RSVP
          </button>
        </form>
      </div>
    </div>
  );
};

export default Rsvp;
