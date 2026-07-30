import Sidebar from "../components/Dashboard/Sidebar";
import Topbar from "../components/Dashboard/Topbar";
import UploadCard from "../components/Dashboard/UploadCard";
import ATSCard from "../components/Dashboard/ATSCard";
import SuggestionCard from "../components/Dashboard/SuggestionCard";
import JobMatches from "../components/Dashboard/JobMatches";
import History from "../components/Dashboard/History";

function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#07111f] text-white">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Top Navigation */}
        <Topbar />

        {/* Dashboard Content */}
        <main className="p-8">

          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold">
              Welcome to HirePilot AI 👋
            </h1>

            <p className="text-slate-400 mt-2">
              Upload your resume to receive an ATS score, AI-powered suggestions,
              and personalized job recommendations.
            </p>
          </div>

          {/* Upload Resume */}
          <UploadCard />

          {/* ATS Score & AI Suggestions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <ATSCard />
            <SuggestionCard />
          </div>

          {/* Recommended Jobs */}
          <JobMatches />

          {/* Resume History */}
          <History />

        </main>

      </div>

    </div>
  );
}

export default Dashboard;