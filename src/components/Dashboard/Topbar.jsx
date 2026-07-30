import { FaSearch, FaBell } from "react-icons/fa";

function Topbar() {
  return (
    <header className="flex items-center justify-between bg-[#0B1727] border-b border-slate-800 px-8 py-5">

      {/* Search Bar */}
      <div className="relative w-96">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

        <input
          type="text"
          placeholder="Search jobs, resumes..."
          className="w-full bg-slate-800 rounded-xl py-3 pl-12 pr-4 text-white outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6">

        <button className="relative text-xl text-slate-300 hover:text-white">
          <FaBell />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
            U
          </div>

          <div>
            <h3 className="font-semibold">User</h3>
            <p className="text-sm text-slate-400">
              user@email.com
            </p>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Topbar;