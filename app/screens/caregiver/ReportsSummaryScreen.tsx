import { useState } from "react";
import { Activity, TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { BottomNav } from "../../components/BottomNav";

export function ReportsSummaryScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState("week");

  const stats = [
    {
      label: "Medication Adherence",
      value: "92%",
      change: "+5%",
      trend: "up",
      color: "blue",
    },
    {
      label: "Tasks Completed",
      value: "87%",
      change: "+3%",
      trend: "up",
      color: "green",
    },
    {
      label: "Average Wellbeing",
      value: "Good",
      change: "Stable",
      trend: "neutral",
      color: "purple",
    },
    {
      label: "SOS Alerts",
      value: "2",
      change: "-1",
      trend: "down",
      color: "red",
    },
  ];

  const recentActivities = [
    { date: "Feb 11", event: "All medications taken on time", type: "positive" },
    { date: "Feb 10", event: "Physical therapy completed", type: "positive" },
    { date: "Feb 10", event: "Missed morning medication", type: "negative" },
    { date: "Feb 9", event: "Doctor appointment attended", type: "positive" },
    { date: "Feb 9", event: "Blood pressure recorded: 128/82", type: "neutral" },
  ];

  const healthMetrics = [
    { metric: "Blood Pressure", value: "128/82 mmHg", status: "normal", date: "Today" },
    { metric: "Blood Sugar", value: "108 mg/dL", status: "normal", date: "Today" },
    { metric: "Heart Rate", value: "72 bpm", status: "normal", date: "Yesterday" },
    { metric: "Weight", value: "165 lbs", status: "stable", date: "3 days ago" },
  ];

  return (
    <MobileScreen>
      <TopNav title="Reports" showBack={false} />

      <div className="p-6 pb-24">
        {/* Period Selector */}
        <div className="mb-6">
          <div className="flex gap-2">
            {["week", "month", "3months"].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  selectedPeriod === period
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {period === "week" ? "This Week" : period === "month" ? "This Month" : "3 Months"}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {stats.map((stat) => {
            const colorClasses = {
              blue: "bg-blue-50 border-blue-200",
              green: "bg-green-50 border-green-200",
              purple: "bg-purple-50 border-purple-200",
              red: "bg-red-50 border-red-200",
            };
            return (
              <div
                key={stat.label}
                className={`rounded-xl border p-4 ${
                  colorClasses[stat.color as keyof typeof colorClasses]
                }`}
              >
                <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <div className="flex items-center text-sm">
                  {stat.trend === "up" && (
                    <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                  )}
                  {stat.trend === "down" && (
                    <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
                  )}
                  <span
                    className={
                      stat.trend === "up"
                        ? "text-green-600"
                        : stat.trend === "down"
                        ? "text-red-600"
                        : "text-gray-600"
                    }
                  >
                    {stat.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Health Metrics */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Health Metrics</h2>
          <div className="bg-white rounded-xl border border-gray-200 divide-y">
            {healthMetrics.map((item, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{item.metric}</p>
                  <p className="text-sm text-gray-600">{item.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{item.value}</p>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      item.status === "normal"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivities.map((activity, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-start">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 mr-3 flex-shrink-0">
                    {activity.type === "positive" ? (
                      <Activity className="w-4 h-4 text-green-600" />
                    ) : activity.type === "negative" ? (
                      <Activity className="w-4 h-4 text-red-600" />
                    ) : (
                      <Activity className="w-4 h-4 text-gray-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.event}</p>
                    <p className="text-xs text-gray-500 mt-1 flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {activity.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav role="caregiver" />
    </MobileScreen>
  );
}
