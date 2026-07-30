import { FaBriefcase, FaMapMarkerAlt, FaMoneyBillWave } from "react-icons/fa";

function JobMatches() {
  const jobs = [
    {
      id: 1,
      company: "Google",
      role: "Frontend Developer",
      location: "Bangalore",
      salary: "₹18 LPA",
      match: "96%",
    },
    {
      id: 2,
      company: "Microsoft",
      role: "React Developer",
      location: "Hyderabad",
      salary: "₹16 LPA",
      match: "93%",
    },
    {
      id: 3,
      company: "Amazon",
      role: "Software Development Engineer",
      location: "Chennai",
      salary: "₹20 LPA",
      match: "89%",
    },
  ];

  return (
    <div className="bg-[#0B1727] border border-slate-800 rounded-2xl p-6 mt-8 shadow-lg">
      
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FaBriefcase className="text-blue-400" />
          Recommended Jobs
        </h2>

        <span className="text-slate-400 text-sm">
          {jobs.length} Matches
        </span>
      </div>

      <div className="space-y-5">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-[#111C2F] rounded-xl p-5 hover:bg-[#18253C] transition duration-300 flex flex-col lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-white">
                {job.company}
              </h3>

              <p className="text-slate-300 mt-1">
                {job.role}
              </p>

              <div className="flex flex-wrap gap-5 mt-3 text-sm text-slate-400">

                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt />
                  {job.location}
                </span>

                <span className="flex items-center gap-2">
                  <FaMoneyBillWave />
                  {job.salary}
                </span>

              </div>
            </div>

            <div className="mt-5 lg:mt-0 flex flex-col items-end gap-3">

              <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full font-semibold">
                {job.match} Match
              </span>

              <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg transition duration-300 font-medium">
                Apply
              </button>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default JobMatches;