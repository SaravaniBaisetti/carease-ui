import { Link } from "react-router";
import { AlertCircle, Pill, CheckCircle, Activity, Plus, ChevronRight } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { BottomNav } from "../../components/BottomNav";
import { Button } from "../../components/ui/button";

export function CaregiverDashboardScreen() {
  const alerts = [
    { id: "1", type: "sos", message: "Margaret triggered SOS", time: "2 min ago", urgent: true },
    { id: "2", type: "medicine", message: "Medicine reminder missed", time: "1 hour ago", urgent: false },
  ];

  const upcomingTasks = [
    { id: "1", title: "Blood pressure medication", time: "2:00 PM", status: "pending" },
    { id: "2", title: "Lunch preparation", time: "12:30 PM", status: "completed" },
    { id: "3", title: "Physical therapy session", time: "4:00 PM", status: "pending" },
  ];

  return (
    <MobileScreen>
      <div className="pb-20">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Caregiver Dashboard</p>
              <h1 className="text-2xl font-bold text-gray-900">Welcome, Sarah</h1>
            </div>
            <Link to="/caregiver/elder-profile">
              <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center text-purple-700 font-bold text-lg">
                MT
              </div>
            </Link>
          </div>
        </header>

        {/* Alerts Section */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Active Alerts</h2>
            <Link to="/caregiver/alerts" className="text-blue-600 text-sm font-medium">
              View All
            </Link>
          </div>

          <div className="space-y-3 mb-6">
            {alerts.map((alert) => (
              <Link
                key={alert.id}
                to={alert.type === "sos" ? "/caregiver/sos-detail" : "/caregiver/alerts"}
                className="block"
              >
                <div
                  className={`flex items-start p-4 rounded-xl ${
                    alert.urgent
                      ? "bg-red-50 border-2 border-red-200"
                      : "bg-yellow-50 border border-yellow-200"
                  }`}
                >
                  <AlertCircle
                    className={`w-6 h-6 mr-3 mt-1 ${
                      alert.urgent ? "text-red-600" : "text-yellow-600"
                    }`}
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{alert.message}</p>
                    <p className="text-sm text-gray-600 mt-1">{alert.time}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </Link>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              <Link to="/caregiver/medicines">
                <div className="bg-blue-500 rounded-xl p-4 text-white">
                  <Pill className="w-8 h-8 mb-2" />
                  <p className="font-semibold">Medicines</p>
                </div>
              </Link>
              <Link to="/caregiver/tasks">
                <div className="bg-green-500 rounded-xl p-4 text-white">
                  <CheckCircle className="w-8 h-8 mb-2" />
                  <p className="font-semibold">Tasks</p>
                </div>
              </Link>
              <Link to="/caregiver/reports">
                <div className="bg-purple-500 rounded-xl p-4 text-white">
                  <Activity className="w-8 h-8 mb-2" />
                  <p className="font-semibold">Reports</p>
                </div>
              </Link>
              <Link to="/caregiver/tasks">
                <div className="bg-orange-500 rounded-xl p-4 text-white">
                  <Plus className="w-8 h-8 mb-2" />
                  <p className="font-semibold">Add Task</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Today's Tasks */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Today's Schedule</h2>
            <div className="bg-white rounded-xl border border-gray-200 divide-y">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="p-4 flex items-center">
                  <div
                    className={`w-3 h-3 rounded-full mr-3 ${
                      task.status === "completed" ? "bg-green-500" : "bg-blue-500"
                    }`}
                  />
                  <div className="flex-1">
                    <p
                      className={`font-medium ${
                        task.status === "completed"
                          ? "text-gray-500 line-through"
                          : "text-gray-900"
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-sm text-gray-500">{task.time}</p>
                  </div>
                  {task.status === "completed" && (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <BottomNav role="caregiver" />
    </MobileScreen>
  );
}
