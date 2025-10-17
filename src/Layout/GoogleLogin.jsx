import React, { useEffect, useRef } from "react";
import { SignInButton, useUser, useClerk } from "@clerk/clerk-react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";

const GoogleLogin = () => {
  const { user } = useUser();
  const { signOut } = useClerk();
  const formRef = useRef(null);

  // EmailJS credentials
  const SERVICE_ID = "service_64cv6pl";
  const TEMPLATE_ID_USER = "template_lxfcq3w"; // email to user
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  useEffect(() => {
    if (user) {
      const tempForm = {
        user_name: user.firstName + (user.lastName ? ` ${user.lastName}` : ""),
        user_email: user.primaryEmailAddress.emailAddress,
        message: `Thanks for confirming your RSVP for the party! 🎉🎂`,
      };

      // Send email and show toast
      emailjs
        .send(SERVICE_ID, TEMPLATE_ID_USER, tempForm, PUBLIC_KEY)
        .then(() => {
          toast.success(
            `🎉 Thank you ${user.firstName}! Confirmation email has been sent.`,
            { duration: 3000 }
          );

          // Logout automatically after 3 seconds (once toast completes)
          setTimeout(() => {
            signOut();
          }, 3200);
        })
        .catch((error) => {
          console.error("❌ Failed to send email:", error);
          toast.error("❌ Something went wrong. Please try again.");
        });
    }
  }, [user]);

  return (
    <div className="flex flex-col items-center gap-4">
      <Toaster position="top-right" reverseOrder={false} />
      {!user ? (
        <SignInButton mode="modal">
          <button className="bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition">
            Continue with Google
          </button>
        </SignInButton>
      ) : (
        <h2 className="text-2xl font-bold text-teal-700">
          Thank You for RSVP
        </h2>
      )}
    </div>
  );
};

export default GoogleLogin;
