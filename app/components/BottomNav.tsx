import { Home, Bell, List, FileText, User } from "lucide-react";
import { Link, useLocation } from "react-router";

interface BottomNavProps {
  role: "caregiver" | "family";
}

export function BottomNav({ role }: BottomNavProps) {
  const location = useLocation();

  const caregiverNavItems = [
    { icon: Home, label: "Home", path: "/caregiver/dashboard" },
    { icon: Bell, label: "Alerts", path: "/caregiver/alerts" },
    { icon: List, label: "Tasks", path: "/caregiver/tasks" },
    { icon: FileText, label: "Reports", path: "/caregiver/reports" },
  ];

  const familyNavItems = [
    { icon: Home, label: "Home", path: "/family/dashboard" },
    { icon: Bell, label: "Alerts", path: "/family/alerts-history" },
    { icon: FileText, label: "Records", path: "/family/medical-records" },
    { icon: User, label: "Profile", path: "/family/dashboard" },
  ];

  const navItems = role === "caregiver" ? caregiverNavItems : familyNavItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
      <div className="max-w-md mx-auto flex items-center justify-around h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full ${
                isActive ? "text-blue-600" : "text-gray-600"
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
