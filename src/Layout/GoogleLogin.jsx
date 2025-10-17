import React, { useEffect, useRef } from "react";
import { SignInButton, SignOutButton, useUser } from "@clerk/clerk-react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";
const GoogleLogin = () => {
  const { user } = useUser();
  const formRef = useRef(null);

  // EmailJS credentials
  const SERVICE_ID = "service_64cv6pl";
  const TEMPLATE_ID_USER = "template_lxfcq3w"; // email to user
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  useEffect(() => {
    // Only send email if user is logged in
    if (user) {
      // Create a temporary "form" object to match EmailJS template variables
      const tempForm = {
        user_name: user.firstName + (user.lastName ? ` ${user.lastName}` : ""),
        user_email: user.primaryEmailAddress.emailAddress,
        message: `Thanks for confirming your RSVP for the party! 🎉🎂`,
      };

      // Send email
      emailjs
        .send(SERVICE_ID, TEMPLATE_ID_USER, tempForm, PUBLIC_KEY)
        .then(() => {
         toast.success(
        `🎉 Thank you ${user ? user.firstName : "Guest"} for coming to the party! Confirmation email has been sent.`
      );
        })
        .catch((error) => {
          console.error("❌ Failed to send email:", error);
        });
    }
  }, [user]);

  return (
    <div className="flex flex-col items-center gap-4">
      {!user ? (
        <SignInButton mode="modal">
          <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition">
            Continue with Google
          </button>
        </SignInButton>
      ) : (
        <>
          <h2 className="text-2xl font-bold text-teal-700">
            Welcome, {user.firstName}!
          </h2>
          <SignOutButton>
            <button className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition">
              Logout
            </button>
          </SignOutButton>
        </>
      )}
    </div>
  );
};

export default GoogleLogin;
