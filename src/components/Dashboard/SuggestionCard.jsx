import {
  FaLightbulb,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

function SuggestionCard() {
  const suggestions = [
    {
      id: 1,
      text: "Add React, Node.js and Express projects.",
      priority: "High",
    },
    {
      id: 2,
      text: "Improve your professional summary.",
      priority: "Medium",
    },
    {
      id: 3,
      text: "Include measurable achievements.",
      priority: "High",
    },
    {
      id: 4,
      text: "Add more ATS keywords.",
      priority: "Low",
    },
  ];

  const badgeColor = (priority) => {
    if (priority === "High")
      return "bg-red-500/20 text-red-400";

    if (priority === "Medium")
      return "bg-yellow-500/20 text-yellow-400";

    return "bg-green-500/20 text-green-400";
  };

  return (
    <div className="bg-[#0B1727] border border-slate-800 rounded-2xl p-6 shadow-lg">

      <div className="flex items-center justify-between mb-6">

        <div className="flex items-center gap-3">
          <FaLightbulb className="text-yellow-400 text-2xl" />

          <h2 className="text-2xl font-bold">
            AI Suggestions
          </h2>
        </div>

        <span className="text-sm text-slate-400">
          4 Suggestions
        </span>

      </div>

      <div className="space-y-4">

        {suggestions.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center bg-[#111C2F] rounded-xl p-4 hover:bg-[#18253C] transition duration-300"
          >
            <div className="flex items-start gap-3">

              <FaCheckCircle className="text-green-400 mt-1" />

              <p className="text-slate-300">
                {item.text}
              </p>

            </div>

            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${badgeColor(
                item.priority
              )}`}
            >
              {item.priority}
            </span>
          </div>
        ))}

      </div>

      <button
        className="mt-6 w-full bg-blue-600 hover:bg-blue-700 transition duration-300 rounded-xl py-3 font-semibold flex items-center justify-center gap-2"
      >
        Apply Suggestions
        <FaArrowRight />
      </button>

    </div>
  );
}

export default SuggestionCard;