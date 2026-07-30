import { FaFilePdf, FaDownload, FaCalendarAlt } from "react-icons/fa";

function History() {
  const history = [
    {
      id: 1,
      name: "Resume_July_2026.pdf",
      score: 92,
      date: "29 Jul 2026",
    },
    {
      id: 2,
      name: "Resume_June_2026.pdf",
      score: 88,
      date: "12 Jun 2026",
    },
    {
      id: 3,
      name: "Resume_May_2026.pdf",
      score: 81,
      date: "02 May 2026",
    },
  ];

  return (
    <div className="bg-[#0B1727] border border-slate-800 rounded-2xl p-6 mt-8 shadow-lg">

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          Resume History
        </h2>

        <span className="text-slate-400">
          {history.length} Uploads
        </span>
      </div>

      <div className="space-y-4">

        {history.map((resume) => (

          <div
            key={resume.id}
            className="bg-[#111C2F] rounded-xl p-5 hover:bg-[#18253C] transition flex flex-col md:flex-row md:justify-between md:items-center"
          >

            <div>

              <div className="flex items-center gap-3">

                <FaFilePdf className="text-red-400 text-xl" />

                <h3 className="font-semibold">
                  {resume.name}
                </h3>

              </div>

              <div className="flex gap-6 mt-3 text-sm text-slate-400">

                <span className="flex items-center gap-2">
                  <FaCalendarAlt />
                  {resume.date}
                </span>

                <span>
                  ATS Score:
                  <span className="text-green-400 font-semibold ml-1">
                    {resume.score}
                  </span>
                </span>

              </div>

            </div>

            <button className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg flex items-center gap-2 transition">
              <FaDownload />
              Download
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default History;