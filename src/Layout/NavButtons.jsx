import React from 'react';
import { Link } from 'react-scroll';

const NavButtons = ({ sections }) => {
  return (
    <div className="flex gap-4 justify-center mt-4">
      {sections.map((section) => (
        <Link
          key={section.id}
          to={section.id}        // Scroll target id
          smooth={true}          // Smooth scrolling
          duration={500}         // Duration in ms
          className="bg-trasparent border-2 border-teal-600 rounded-2xl text-black text-2xl px-4 py-2  cursor-pointer transition"
        >
          {section.label}
        </Link>
      ))}
    </div>
  );
};

export default NavButtons;
