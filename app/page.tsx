import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center p-6">
      <Header />

      {/* Framed Container */}
      <div className="max-w-5xl w-full bg-white border border-gray-200 rounded-xl shadow-lg p-8 mt-24">
        {/* Hero Section */}
        <section className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">
            Check Your CV for Mistakes — Get Suggestions for Improvements
          </h1>
          <p className="mb-6 text-lg text-gray-600">
            Instantly scan your CV for grammar, formatting, and keyword gaps.
            Get a tailored report to help you land more interviews.
          </p>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold transition">
            Get Started
          </button>
        </section>

        {/* Infographic Section */}
        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-xl shadow p-6 text-center">
            <h2 className="text-3xl font-bold text-blue-500">12</h2>
            <p className="text-gray-600">Discrepancies Found</p>
          </div>
          <div className="bg-gray-50 rounded-xl shadow p-6 text-center">
            <h2 className="text-3xl font-bold text-blue-500">5</h2>
            <p className="text-gray-600">Suggestions for Improvement</p>
          </div>
          <div className="bg-gray-50 rounded-xl shadow p-6 text-center">
            <h2 className="text-3xl font-bold text-blue-500">87%</h2>
            <p className="text-gray-600">Overall Score</p>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="bg-blue-100 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
                📄
              </div>
              <h3 className="font-semibold mb-2">1. Upload Your CV</h3>
              <p className="text-gray-600">
                Upload your CV as PDF or DOCX securely in seconds.
              </p>
            </div>
            <div>
              <div className="bg-blue-100 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
                ⚙️
              </div>
              <h3 className="font-semibold mb-2">2. Automated Analysis</h3>
              <p className="text-gray-600">
                Our AI checks for grammar, formatting, and keyword optimization.
              </p>
            </div>
            <div>
              <div className="bg-blue-100 w-16 h-16 flex items-center justify-center rounded-full mx-auto mb-4">
                📊
              </div>
              <h3 className="font-semibold mb-2">3. Get Your Report</h3>
              <p className="text-gray-600">
                Receive a clear, actionable improvement plan with an overall score.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-10">
            Why Choose CVMatchup?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-gray-50 rounded-xl shadow">
              <h3 className="font-semibold mb-2">Detailed Checks</h3>
              <p className="text-gray-600">
                More than spellcheck — we find structural, style, and content gaps.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow">
              <h3 className="font-semibold mb-2">Tailored to Your Job</h3>
              <p className="text-gray-600">
                Match your CV to job descriptions for better interview chances.
              </p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow">
              <h3 className="font-semibold mb-2">Privacy First</h3>
              <p className="text-gray-600">
                Your CV is never stored — analysis happens instantly and securely.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-20 text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Ready to Optimize Your CV?
          </h2>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition">
            Upload Your CV Now
          </button>
        </section>
      </div>

      <Footer />
    </main>
  );
}
