const features = [
  {
    title: "Resume Analysis",
    description: "Get detailed feedback on your resume with AI-powered analysis.",
    icon: "📄",
  },
  {
    title: "ATS Score",
    description: "Check how well your resume matches ATS requirements.",
    icon: "🎯",
  },
  {
    title: "AI Suggestions",
    description: "Receive smart recommendations to improve your resume.",
    icon: "🤖",
  },
  {
    title: "Cover Letter",
    description: "Generate professional cover letters in seconds.",
    icon: "✍️",
  },
  {
    title: "Job Matching",
    description: "Find jobs that best match your skills and experience.",
    icon: "💼",
  },
  {
    title: "Interview Prep",
    description: "Practice common interview questions with AI guidance.",
    icon: "🎤",
  },
];

function Features() {
  return (
    <section className="bg-slate-950 text-white py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center">
          Powerful Features
        </h2>

        <p className="text-gray-400 text-center mt-4 max-w-2xl mx-auto">
          Everything you need to build a stronger resume and increase your
          chances of landing your dream job.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-4xl">{feature.icon}</div>

              <h3 className="text-2xl font-semibold mt-4">
                {feature.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;