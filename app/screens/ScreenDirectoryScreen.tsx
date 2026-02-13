import { Link } from "react-router";
import { MobileScreen } from "../components/MobileScreen";
import { ChevronRight } from "lucide-react";

export function ScreenDirectoryScreen() {
  const screenGroups = [
    {
      title: "Authentication & Onboarding (4 screens)",
      screens: [
        { name: "Splash Screen", path: "/" },
        { name: "Role Selection", path: "/role-selection" },
        { name: "Login / OTP Verification", path: "/login" },
        { name: "Link Elder to Caregiver", path: "/link-elder" },
      ],
    },
    {
      title: "Elder Flow (5 screens)",
      screens: [
        { name: "Elder Onboarding", path: "/elder/onboarding" },
        { name: "Elder Home Dashboard", path: "/elder/home" },
        { name: "Medicine Reminder", path: "/elder/medicine-reminder" },
        { name: "Daily Wellbeing Check-in", path: "/elder/wellbeing-check" },
        { name: "SOS Active Screen", path: "/elder/sos-active" },
      ],
    },
    {
      title: "Caregiver Flow (8 screens)",
      screens: [
        { name: "Caregiver Onboarding", path: "/caregiver/onboarding" },
        { name: "Caregiver Dashboard", path: "/caregiver/dashboard" },
        { name: "Alerts List", path: "/caregiver/alerts" },
        { name: "SOS Detail with Map", path: "/caregiver/sos-detail" },
        { name: "Medicines List", path: "/caregiver/medicines" },
        { name: "Add/Edit Medicine", path: "/caregiver/medicines/add" },
        { name: "Tasks List", path: "/caregiver/tasks" },
        { name: "Reports Summary", path: "/caregiver/reports" },
        { name: "Elder Profile", path: "/caregiver/elder-profile" },
      ],
    },
    {
      title: "Family Flow (3 screens)",
      screens: [
        { name: "Family Dashboard", path: "/family/dashboard" },
        { name: "Alerts History", path: "/family/alerts-history" },
        { name: "Medical Records View", path: "/family/medical-records" },
      ],
    },
    {
      title: "Nurse Flow (2 screens)",
      screens: [
        { name: "Assigned Elders", path: "/nurse/assigned-elders" },
        { name: "Update Vitals / Medical Notes", path: "/nurse/update-vitals/1" },
      ],
    },
  ];

  const totalScreens = screenGroups.reduce((sum, group) => sum + group.screens.length, 0);

  return (
    <MobileScreen className="bg-white">
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">CareEase App</h1>
          <p className="text-lg text-gray-600">Mobile Wireframe System</p>
          <p className="text-sm text-gray-500 mt-2">
            {totalScreens} screens across 5 user flows
          </p>
        </div>

        <div className="space-y-6">
          {screenGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-bold text-gray-700 mb-3 uppercase">
                {group.title}
              </h2>
              <div className="bg-white rounded-xl border border-gray-200 divide-y">
                {group.screens.map((screen) => (
                  <Link
                    key={screen.path}
                    to={screen.path}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 active:bg-gray-100"
                  >
                    <span className="text-gray-900 font-medium">{screen.name}</span>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Design Features</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>✓ Mobile-first responsive design</li>
            <li>✓ Senior-friendly large text and touch targets</li>
            <li>✓ Card-based layouts with clear hierarchy</li>
            <li>✓ Role-specific navigation patterns</li>
            <li>✓ Persistent SOS access for elders</li>
            <li>✓ Bottom navigation for caregivers and family</li>
          </ul>
        </div>
      </div>
    </MobileScreen>
  );
}