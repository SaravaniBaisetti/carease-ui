import { Link } from "react-router";
import { User, Heart, Users, Stethoscope } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";

export function RoleSelectionScreen() {
  const roles = [
    {
      icon: User,
      label: "Elder",
      description: "I need care support",
      path: "/login?role=elder",
      color: "bg-purple-500",
    },
    {
      icon: Heart,
      label: "Caregiver",
      description: "I provide care",
      path: "/login?role=caregiver",
      color: "bg-blue-500",
    },
    {
      icon: Users,
      label: "Family Member",
      description: "I'm a family member",
      path: "/login?role=family",
      color: "bg-green-500",
    },
    {
      icon: Stethoscope,
      label: "Nurse",
      description: "Healthcare professional",
      path: "/login?role=nurse",
      color: "bg-red-500",
    },
  ];

  return (
    <MobileScreen className="bg-white">
      <div className="flex flex-col h-screen p-6">
        <div className="mt-8 mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to CareEase</h1>
          <p className="text-lg text-gray-600">Select your role to continue</p>
        </div>

        <div className="flex-1 space-y-4">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Link
                key={role.label}
                to={role.path}
                className="block"
              >
                <div className="flex items-center p-6 bg-white border-2 border-gray-200 rounded-2xl active:border-blue-500 active:bg-blue-50 transition-colors">
                  <div className={`${role.color} p-4 rounded-xl mr-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{role.label}</h2>
                    <p className="text-sm text-gray-600">{role.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </MobileScreen>
  );
}
