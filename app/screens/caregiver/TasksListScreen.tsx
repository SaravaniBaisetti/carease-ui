import { Link } from "react-router";
import { Plus, CheckCircle, Circle, Clock, ChevronRight } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { BottomNav } from "../../components/BottomNav";
import { Button } from "../../components/ui/button";

export function TasksListScreen() {
  const tasks = [
    {
      id: "1",
      title: "Blood pressure medication",
      description: "Remind Margaret to take her morning BP medication",
      time: "8:00 AM",
      status: "completed",
      category: "Medicine",
    },
    {
      id: "2",
      title: "Lunch preparation",
      description: "Prepare low-sodium meal",
      time: "12:30 PM",
      status: "completed",
      category: "Meal",
    },
    {
      id: "3",
      title: "Blood pressure medication",
      description: "Evening BP medication reminder",
      time: "2:00 PM",
      status: "pending",
      category: "Medicine",
    },
    {
      id: "4",
      title: "Physical therapy session",
      description: "15-minute walking exercise",
      time: "4:00 PM",
      status: "pending",
      category: "Exercise",
    },
    {
      id: "5",
      title: "Check blood sugar",
      description: "Record blood sugar levels before dinner",
      time: "6:00 PM",
      status: "pending",
      category: "Health Check",
    },
    {
      id: "6",
      title: "Evening medications",
      description: "Give all evening medications",
      time: "8:00 PM",
      status: "pending",
      category: "Medicine",
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      Medicine: "bg-blue-100 text-blue-700",
      Meal: "bg-green-100 text-green-700",
      Exercise: "bg-purple-100 text-purple-700",
      "Health Check": "bg-orange-100 text-orange-700",
    };
    return colors[category] || "bg-gray-100 text-gray-700";
  };

  const pendingTasks = tasks.filter((t) => t.status === "pending");
  const completedTasks = tasks.filter((t) => t.status === "completed");

  return (
    <MobileScreen>
      <TopNav title="Tasks" showBack={false} />

      <div className="p-6 pb-24">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-gray-600">Today's schedule</p>
            <p className="text-lg font-semibold text-gray-900">
              {pendingTasks.length} tasks remaining
            </p>
          </div>
          <Link to="/caregiver/dashboard">
            <Button className="h-10">
              <Plus className="w-5 h-5 mr-1" />
              Add
            </Button>
          </Link>
        </div>

        {/* Pending Tasks */}
        {pendingTasks.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-3">PENDING</h2>
            <div className="space-y-3">
              {pendingTasks.map((task) => (
                <Link key={task.id} to="/caregiver/dashboard" className="block">
                  <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <div className="flex items-start">
                      <button className="mt-1 mr-3">
                        <Circle className="w-6 h-6 text-gray-400" />
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold text-gray-900">{task.title}</h3>
                          <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm text-gray-500">
                            <Clock className="w-4 h-4 mr-1" />
                            {task.time}
                          </div>
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(
                              task.category
                            )}`}
                          >
                            {task.category}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">COMPLETED</h2>
            <div className="space-y-3">
              {completedTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white rounded-xl border border-gray-200 p-4 opacity-75"
                >
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-500 line-through mb-1">
                        {task.title}
                      </h3>
                      <p className="text-sm text-gray-400 mb-2">{task.description}</p>
                      <div className="flex items-center text-sm text-gray-400">
                        <Clock className="w-4 h-4 mr-1" />
                        {task.time}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <BottomNav role="caregiver" />
    </MobileScreen>
  );
}
