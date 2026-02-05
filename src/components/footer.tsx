// src/components/Footer.tsx

import SocialIcons from "./socialicon";


export default function Footer() {
  return (
    <footer className="border-t mt-8 bg-white">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm">
          © {new Date().getFullYear()} MyWebsite. All rights reserved.
        </p>
        <SocialIcons />
      </div>
    </footer>
  );
}
