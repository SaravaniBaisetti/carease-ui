import { useNavigate } from "react-router";
import { Heart, Bell, Activity, CheckCircle } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { Button } from "../../components/ui/button";

export function CaregiverOnboardingScreen() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Bell,
      title: "Real-Time Alerts",
      description: "Get instant notifications for SOS, missed medications, and health updates",
    },
    {
      icon: Activity,
      title: "Track Everything",
      description: "Manage medications, tasks, appointments, and daily check-ins in one place",
    },
    {
      icon: CheckCircle,
      title: "Share with Family",
      description: "Keep family members informed with automatic updates and reports",
    },
  ];

  return (
    <MobileScreen>
      <div className="flex flex-col h-screen bg-white p-6">
        {/* Logo */}
        <div className="flex justify-center mt-8 mb-8">
          <div className="bg-blue-500 p-6 rounded-3xl">
            <Heart className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">
            Welcome, Caregiver!
          </h1>
          <p className="text-lg text-gray-600 mb-10 text-center">
            Everything you need to provide excellent care
          </p>

          <div className="space-y-5">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-gray-50 rounded-2xl p-5">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-xl mr-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mt-8">
            <p className="text-sm text-blue-900 text-center">
              <strong>Tip:</strong> Start by adding the elder's medications and setting up daily
              tasks for seamless care coordination.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pb-6">
          <Button
            onClick={() => navigate("/caregiver/dashboard")}
            className="w-full h-14 text-lg font-bold rounded-xl"
          >
            Go to Dashboard
          </Button>
        </div>
      </div>
    </MobileScreen>
  );
}
