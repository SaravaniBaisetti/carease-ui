import { Link } from "react-router";
import { User, Activity, Clock, MapPin, ChevronRight } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";

export function AssignedEldersScreen() {
  const assignedElders = [
    {
      id: "1",
      name: "Margaret Thompson",
      age: 85,
      code: "MT-4821",
      address: "123 Oak Street, Apt 4B",
      conditions: ["Hypertension", "Diabetes Type 2"],
      lastVisit: "Yesterday",
      nextVisit: "Today, 2:00 PM",
      status: "scheduled",
      vitalsLastUpdated: "2 days ago",
    },
    {
      id: "2",
      name: "Robert Chen",
      age: 78,
      code: "RC-3492",
      address: "456 Maple Avenue",
      conditions: ["COPD", "Arthritis"],
      lastVisit: "3 days ago",
      nextVisit: "Tomorrow, 10:00 AM",
      status: "upcoming",
      vitalsLastUpdated: "3 days ago",
    },
    {
      id: "3",
      name: "Dorothy Williams",
      age: 82,
      code: "DW-7156",
      address: "789 Pine Road",
      conditions: ["Heart Disease", "Osteoporosis"],
      lastVisit: "5 days ago",
      nextVisit: "Feb 15, 3:00 PM",
      status: "upcoming",
      vitalsLastUpdated: "5 days ago",
    },
  ];

  const getStatusBadge = (status: string) => {
    if (status === "scheduled") {
      return "bg-blue-100 text-blue-700 border-blue-200";
    }
    return "bg-gray-100 text-gray-700 border-gray-200";
  };

  return (
    <MobileScreen>
      <TopNav title="Assigned Elders" showBack={false} />

      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome, Nurse Sarah</h1>
          <p className="text-gray-600">You have {assignedElders.length} assigned patients</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">3</p>
            <p className="text-xs text-gray-600">Total Patients</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-600">1</p>
            <p className="text-xs text-gray-600">Today's Visits</p>
          </div>
          <div className="bg-orange-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-orange-600">2</p>
            <p className="text-xs text-gray-600">Upcoming</p>
          </div>
        </div>

        {/* Elders List */}
        <div>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">MY PATIENTS</h2>
          <div className="space-y-4">
            {assignedElders.map((elder) => (
              <Link
                key={elder.id}
                to={`/nurse/update-vitals/${elder.id}`}
                className="block bg-white rounded-xl border border-gray-200 p-4"
              >
                <div className="flex items-start mb-3">
                  <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center text-purple-700 font-bold mr-3">
                    {elder.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{elder.name}</h3>
                        <p className="text-sm text-gray-600">
                          {elder.age} years • {elder.code}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-start text-sm">
                    <MapPin className="w-4 h-4 text-gray-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{elder.address}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Clock className="w-4 h-4 text-gray-500 mr-2 flex-shrink-0" />
                    <span className="text-gray-600">Next visit: {elder.nextVisit}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Activity className="w-4 h-4 text-gray-500 mr-2 flex-shrink-0" />
                    <span className="text-gray-600">
                      Vitals last updated: {elder.vitalsLastUpdated}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  {elder.conditions.map((condition, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full"
                    >
                      {condition}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span
                    className={`text-xs px-3 py-1 rounded-full border ${getStatusBadge(
                      elder.status
                    )}`}
                  >
                    {elder.status === "scheduled" ? "Visit Today" : "Upcoming"}
                  </span>
                  <button className="text-sm text-blue-600 font-medium">
                    Update Vitals →
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </MobileScreen>
  );
}
