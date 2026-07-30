const steps = [
  {
    number: "01",
    title: "Upload Resume",
    description:
      "Upload your resume in PDF or DOCX format securely.",
    icon: "📄",
  },
  {
    number: "02",
    title: "AI Analysis",
    description:
      "Our AI analyzes your resume for ATS compatibility, keywords, and formatting.",
    icon: "🤖",
  },
  {
    number: "03",
    title: "Get Insights",
    description:
      "Receive your ATS score along with personalized improvement suggestions.",
    icon: "📊",
  },
  {
    number: "04",
    title: "Apply with Confidence",
    description:
      "Download your improved resume and apply for your dream job.",
    icon: "🚀",
  },
];

function HowItWorks() {
  return (
    <section className="py-24 px-8">
      <div className="max-w-7xl mx-auto">

        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            How It Works
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto text-lg">
            Improve your resume in just four simple steps using AI-powered
            analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mt-16">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-[#111c2e] border border-slate-700 rounded-2xl p-8 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="flex justify-between items-center">
                <div className="text-5xl">{step.icon}</div>

                <span className="text-blue-400 font-bold text-lg">
                  {step.number}
                </span>
              </div>

              <h3 className="text-2xl font-semibold text-white mt-6">
                {step.title}
              </h3>

              <p className="text-gray-400 mt-4 leading-7">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;