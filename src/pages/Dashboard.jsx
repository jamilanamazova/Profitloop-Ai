import Sidebar from "../components/Sidebar";
import HeroMetrics from "../components/HeroMetrics";

function Dashboard() {
  return (
    <div className="flex bg-[#f3f4f6] min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-10">

        {/* Header */}
        <div className="flex items-center justify-between">

          <div>
            <h1 className="text-5xl font-bold text-black">
              BRAVO PROFITLOOP AI
            </h1>

            <p className="text-gray-600 mt-3 text-lg">
              Autonomous Retail Profit Recovery System
            </p>
          </div>

          {/* AI Status */}
          <div className="bg-white border border-gray-300 px-5 py-3 rounded-2xl shadow-sm">
            <p className="text-green-600 font-semibold">
              🟢 AI Engine Active
            </p>
          </div>

        </div>

        {/* Metrics */}
        <HeroMetrics />

      </div>
    </div>
  );
}

export default Dashboard;