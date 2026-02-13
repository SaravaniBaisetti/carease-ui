import { Link } from "react-router";
import { AlertCircle, Pill, Frown, Clock, ChevronRight } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { BottomNav } from "../../components/BottomNav";

export function AlertsListScreen() {
  const alerts = [
    {
      id: "1",
      type: "sos",
      icon: AlertCircle,
      title: "SOS Alert",
      message: "Margaret triggered emergency SOS",
      time: "2 minutes ago",
      status: "active",
      color: "red",
      link: "/caregiver/sos-detail",
    },
    {
      id: "2",
      type: "medicine",
      icon: Pill,
      title: "Medicine Missed",
      message: "Blood pressure medication not taken",
      time: "1 hour ago",
      status: "unresolved",
      color: "yellow",
      link: "/caregiver/medicines",
    },
    {
      id: "3",
      type: "wellbeing",
      icon: Frown,
      title: "Low Wellbeing Score",
      message: 'Margaret reported feeling "Not Good" today',
      time: "3 hours ago",
      status: "unresolved",
      color: "orange",
      link: "/caregiver/dashboard",
    },
    {
      id: "4",
      type: "medicine",
      icon: Pill,
      title: "Medication Taken",
      message: "Morning medications confirmed",
      time: "5 hours ago",
      status: "resolved",
      color: "green",
      link: "/caregiver/medicines",
    },
    {
      id: "5",
      type: "appointment",
      icon: Clock,
      title: "Upcoming Appointment",
      message: "Dr. Smith appointment tomorrow at 10:00 AM",
      time: "6 hours ago",
      status: "info",
      color: "blue",
      link: "/caregiver/dashboard",
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      active: "bg-red-100 text-red-700 border-red-200",
      unresolved: "bg-yellow-100 text-yellow-700 border-yellow-200",
      resolved: "bg-green-100 text-green-700 border-green-200",
      info: "bg-blue-100 text-blue-700 border-blue-200",
    };
    return styles[status as keyof typeof styles] || styles.info;
  };

  const getIconColor = (color: string) => {
    const colors = {
      red: "text-red-600 bg-red-100",
      yellow: "text-yellow-600 bg-yellow-100",
      orange: "text-orange-600 bg-orange-100",
      green: "text-green-600 bg-green-100",
      blue: "text-blue-600 bg-blue-100",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <MobileScreen>
      <TopNav title="Alerts" showBack={false} />

      <div className="p-6 pb-24">
        <div className="mb-4">
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium">
              All
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
              Active
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
              Resolved
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => {
            const Icon = alert.icon;
            return (
              <Link key={alert.id} to={alert.link} className="block">
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <div className="flex items-start">
                    <div className={`p-2 rounded-lg mr-3 ${getIconColor(alert.color)}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{alert.message}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{alert.time}</span>
                        <span
                          className={`text-xs px-2 py-1 rounded-full border ${getStatusBadge(
                            alert.status
                          )}`}
                        >
                          {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <BottomNav role="caregiver" />
    </MobileScreen>
  );
}
