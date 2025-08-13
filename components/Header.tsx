"use client";

export default function Header() {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="w-full bg-white shadow fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div
          className="text-xl font-bold text-blue-600 cursor-pointer"
          onClick={() => scrollToSection("top")}
        >
          CVMatchup
        </div>
        <nav className="space-x-6">
          <button
            onClick={() => scrollToSection("how-it-works")}
            className="text-gray-700 hover:text-blue-500"
          >
            How It Works
          </button>
          <button
            onClick={() => scrollToSection("features")}
            className="text-gray-700 hover:text-blue-500"
          >
            Features
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-gray-700 hover:text-blue-500"
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
