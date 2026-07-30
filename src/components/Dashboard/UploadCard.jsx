import { FaCloudUploadAlt } from "react-icons/fa";

function UploadCard() {
  return (
    <div className="bg-[#0B1727] border border-slate-800 rounded-2xl p-8 mt-8">

      <h2 className="text-2xl font-bold mb-2">
        Upload Resume
      </h2>

      <p className="text-slate-400 mb-6">
        Upload your resume to get an ATS score, AI suggestions, and matching jobs.
      </p>

      <div className="border-2 border-dashed border-slate-700 rounded-2xl h-72 flex flex-col justify-center items-center hover:border-blue-500 transition">

        <FaCloudUploadAlt className="text-6xl text-blue-500 mb-5" />

        <h3 className="text-xl font-semibold">
          Drag & Drop Resume
        </h3>

        <p className="text-slate-400 mt-2">
          PDF or DOCX (Max 5 MB)
        </p>

        <button className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold">
          Choose File
        </button>

      </div>

    </div>
  );
}

export default UploadCard;