import { Calendar, AlertCircle, CheckCircle, Clock, Pill, Activity } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { BottomNav } from "../../components/BottomNav";

export function AlertsHistoryScreen() {
  const alertsByDate = [
    {
      date: "Today, Feb 11",
      alerts: [
        {
          id: "1",
          icon: CheckCircle,
          title: "Medicine Taken",
          description: "Blood pressure medication taken successfully",
          time: "2:00 PM",
          status: "resolved",
          color: "green",
        },
        {
          id: "2",
          icon: CheckCircle,
          title: "Task Completed",
          description: "Physical therapy session completed",
          time: "10:30 AM",
          status: "resolved",
          color: "green",
        },
      ],
    },
    {
      date: "Yesterday, Feb 10",
      alerts: [
        {
          id: "3",
          icon: AlertCircle,
          title: "Medicine Missed",
          description: "Evening medication reminder missed",
          time: "8:15 PM",
          status: "resolved",
          color: "yellow",
        },
        {
          id: "4",
          icon: CheckCircle,
          title: "Wellbeing Check-in",
          description: 'Margaret reported feeling "Good"',
          time: "9:00 AM",
          status: "resolved",
          color: "green",
        },
      ],
    },
    {
      date: "Feb 9",
      alerts: [
        {
          id: "5",
          icon: Activity,
          title: "Health Metrics",
          description: "Blood pressure recorded: 128/82 mmHg",
          time: "7:30 PM",
          status: "info",
          color: "blue",
        },
        {
          id: "6",
          icon: CheckCircle,
          title: "Appointment Attended",
          description: "Dr. Smith - Cardiology checkup completed",
          time: "10:00 AM",
          status: "resolved",
          color: "green",
        },
      ],
    },
    {
      date: "Feb 8",
      alerts: [
        {
          id: "7",
          icon: Pill,
          title: "Medication Schedule",
          description: "All medications taken on schedule",
          time: "8:00 PM",
          status: "resolved",
          color: "green",
        },
        {
          id: "8",
          icon: Clock,
          title: "Reminder Set",
          description: "Appointment reminder for Feb 9",
          time: "6:00 PM",
          status: "info",
          color: "blue",
        },
      ],
    },
  ];

  const getIconColor = (color: string) => {
    const colors = {
      green: "text-green-600 bg-green-100",
      yellow: "text-yellow-600 bg-yellow-100",
      blue: "text-blue-600 bg-blue-100",
      red: "text-red-600 bg-red-100",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <MobileScreen>
      <TopNav title="Alert History" showBack={false} />

      <div className="p-6 pb-24">
        <div className="mb-4">
          <p className="text-sm text-gray-600">Viewing history for</p>
          <p className="text-lg font-semibold text-gray-900">Margaret Thompson</p>
        </div>

        <div className="space-y-6">
          {alertsByDate.map((group) => (
            <div key={group.date}>
              <div className="flex items-center mb-3">
                <Calendar className="w-4 h-4 text-gray-500 mr-2" />
                <h2 className="text-sm font-semibold text-gray-700 uppercase">
                  {group.date}
                </h2>
              </div>

              <div className="space-y-3">
                {group.alerts.map((alert) => {
                  const Icon = alert.icon;
                  return (
                    <div
                      key={alert.id}
                      className="bg-white rounded-xl border border-gray-200 p-4"
                    >
                      <div className="flex items-start">
                        <div className={`p-2 rounded-lg mr-3 ${getIconColor(alert.color)}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{alert.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{alert.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-gray-500">{alert.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-6 text-center">
          <button className="text-blue-600 font-medium text-sm">
            Load More History
          </button>
        </div>
      </div>

      <BottomNav role="family" />
    </MobileScreen>
  );
}
