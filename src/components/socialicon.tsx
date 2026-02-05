"use client";

import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

export default function SocialIcons() {
  return (
    <div className="flex space-x-6 mt-4 justify-center">
      {/* Facebook */}
      <a
        href="https://www.facebook.com/share/p/1DBNLziRQL/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 text-2xl"
      >
        <FaFacebook />
      </a>

      {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/maryam-rasheed-b17837311"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-700 hover:text-blue-900 text-2xl"
      >
        <FaLinkedin />
      </a>

      {/* TikTok */}
      <a
        href="https://www.tiktok.com/@maryam.rasheed459"
        target="_blank"
        rel="noopener noreferrer"
        className="text-black hover:text-gray-700 text-2xl"
      >
        <SiTiktok />
      </a>
    </div>
  );
}
