import { Link } from "react-router";
import { Heart, AlertCircle, Activity, FileText, ChevronRight } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { BottomNav } from "../../components/BottomNav";

export function FamilyDashboardScreen() {
  const recentAlerts = [
    { id: "1", type: "Medicine reminder completed", time: "2 hours ago", status: "resolved" },
    { id: "2", type: "Physical therapy session done", time: "5 hours ago", status: "resolved" },
  ];

  const healthSummary = {
    medicationAdherence: "92%",
    lastCheckIn: "Today, 9:00 AM",
    wellbeing: "Good",
    upcomingAppointment: "Tomorrow at 10:00 AM",
  };

  return (
    <MobileScreen>
      <div className="pb-20">
        {/* Header */}
        <header className="bg-gradient-to-br from-green-500 to-blue-500 text-white p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-sm text-green-100">Family Member Dashboard</p>
              <h1 className="text-2xl font-bold">Welcome, Robert</h1>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-lg">
              RT
            </div>
          </div>
        </header>

        <div className="p-6">
          {/* Elder Card */}
          <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6 shadow-sm">
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center text-purple-700 font-bold text-xl mr-4">
                MT
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Margaret Thompson</h2>
                <p className="text-gray-600">Your Mother</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Medication</p>
                <p className="text-lg font-bold text-blue-600">
                  {healthSummary.medicationAdherence}
                </p>
              </div>
              <div className="bg-green-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Wellbeing</p>
                <p className="text-lg font-bold text-green-600">{healthSummary.wellbeing}</p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Link to="/family/alerts-history">
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <AlertCircle className="w-8 h-8 text-orange-500 mb-2" />
                <p className="text-sm text-gray-600">Recent Alerts</p>
                <p className="text-2xl font-bold text-gray-900">2</p>
              </div>
            </Link>
            <Link to="/family/medical-records">
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <FileText className="w-8 h-8 text-blue-500 mb-2" />
                <p className="text-sm text-gray-600">Records</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
            </Link>
          </div>

          {/* Recent Updates */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Recent Updates</h2>
              <Link to="/family/alerts-history" className="text-blue-600 text-sm font-medium">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="bg-white rounded-xl border border-gray-200 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center flex-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{alert.type}</p>
                        <p className="text-sm text-gray-500">{alert.time}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Care Team */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Care Team</h2>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold mr-3">
                    SJ
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Sarah Johnson</p>
                    <p className="text-sm text-gray-600">Primary Caregiver</p>
                  </div>
                </div>
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-sm text-gray-600">Last activity</p>
                <p className="text-sm font-medium text-gray-900">Active now</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav role="family" />
    </MobileScreen>
  );
}
