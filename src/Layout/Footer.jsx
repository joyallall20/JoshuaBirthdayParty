import React from "react";

const Footer = () => {
  return (
    <footer className="bg-teal-600 text-white py-6 px-4 flex flex-col items-center justify-center text-center">
      <p className="text-lg sm:text-base lg:text-xl font-medium italic max-w-2xl">
        "And now we thank you, Our God, and praise your glorious name." —1 Chronicles 29:13
      </p>
      <p className="mt-3 text-sm opacity-80">
        © {new Date().getFullYear()} Joshua's Birthday Party
      </p>
    </footer>
  );
};

export default Footer;
