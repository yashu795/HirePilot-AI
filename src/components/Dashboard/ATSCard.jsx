import { FaChartLine } from "react-icons/fa";

function ATSCard() {
  return (
    <div className="bg-[#0B1727] border border-slate-800 rounded-2xl p-6">

      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          ATS Score
        </h2>

        <FaChartLine className="text-3xl text-green-400" />
      </div>

      <h1 className="text-6xl font-bold text-green-400 mt-8">
        92
      </h1>

      <p className="text-slate-400 mt-3">
        Excellent Resume
      </p>

      <div className="w-full bg-slate-800 rounded-full h-3 mt-8">
        <div className="bg-green-500 h-3 rounded-full w-[92%]"></div>
      </div>

      <p className="text-sm text-slate-500 mt-2">
        Your resume is ATS friendly.
      </p>

    </div>
  );
}

export default ATSCard;