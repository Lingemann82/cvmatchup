"use client";

export default function Footer() {
  const handleContactClick = () => {
    window.location.href = "mailto:contact@cvmatchup.com";
  };

  return (
    <footer className="bg-gray-200 w-full p-4 mt-16 text-center">
      <p className="mb-2">© {new Date().getFullYear()} CVMatchup. All rights reserved.</p>
      <button
        onClick={handleContactClick}
        className="text-blue-500 hover:underline"
      >
        Contact Us
      </button>
    </footer>
  );
}
