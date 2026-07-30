function Hero() {
  return (
    <section className="bg-slate-900 text-white min-h-screen flex items-center px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Section */}
        <div>
          <span className="bg-blue-600/20 text-blue-400 px-4 py-2 rounded-full text-sm">
            🚀 AI-Powered Resume Analyzer
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
            Land Your
            <span className="text-blue-400"> Dream Job </span>
            with AI
          </h1>

          <p className="text-gray-400 text-lg mt-6 max-w-lg">
            Analyze your resume, improve your ATS score, receive AI-powered
            suggestions, and prepare confidently for interviews—all in one
            platform.
          </p>

          <div className="flex gap-4 mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
              Analyze Resume
            </button>

            <button className="border border-gray-600 hover:border-blue-500 hover:text-blue-400 px-6 py-3 rounded-lg transition">
              View Demo
            </button>
          </div>

          <div className="flex gap-8 mt-10 text-gray-400">
            <div>
              <h2 className="text-2xl font-bold text-white">10K+</h2>
              <p>Resumes Analyzed</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">92%</h2>
              <p>Average ATS Score</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">24/7</h2>
              <p>AI Support</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex justify-center">
          <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 w-full max-w-md border border-slate-700">

            <h2 className="text-xl font-bold mb-6">
              Resume Analysis
            </h2>

            <div className="mb-6">
              <div className="flex justify-between">
                <span>ATS Score</span>
                <span className="text-green-400">92%</span>
              </div>

              <div className="w-full bg-slate-700 rounded-full h-3 mt-2">
                <div className="bg-green-500 h-3 rounded-full w-[92%]"></div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-700 p-4 rounded-lg">
                ✅ Add more technical skills
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                ✅ Improve professional summary
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                ✅ Include more ATS keywords
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                ✅ Highlight measurable achievements
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;