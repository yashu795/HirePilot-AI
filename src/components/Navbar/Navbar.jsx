function Navbar() {
  return (
    <nav className="bg-slate-900 text-white flex justify-between items-center px-8 py-5">
      <h1 className="text-2xl font-bold text-blue-400">
        HirePilot AI
      </h1>

      <ul className="flex gap-8">
        <li className="hover:text-blue-400 cursor-pointer">Features</li>
        <li className="hover:text-blue-400 cursor-pointer">How It Works</li>
        <li className="hover:text-blue-400 cursor-pointer">FAQ</li>
      </ul>

      <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 transition">
        Get Started →
      </button>
    </nav>
  );
}

export default Navbar;