import { useNavigate } from "react-router";
import { Heart, Bell, Shield, Users } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { Button } from "../../components/ui/button";

export function ElderOnboardingScreen() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Bell,
      title: "Medicine Reminders",
      description: "Never miss your medications with simple voice reminders",
    },
    {
      icon: Shield,
      title: "One-Touch SOS",
      description: "Get help immediately with our emergency button",
    },
    {
      icon: Users,
      title: "Stay Connected",
      description: "Your family and caregiver can check on you anytime",
    },
  ];

  return (
    <MobileScreen>
      <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-6">
        {/* Logo */}
        <div className="flex justify-center mt-8 mb-8">
          <div className="bg-blue-500 p-6 rounded-3xl">
            <Heart className="w-16 h-16 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Welcome to CareEase
          </h1>
          <p className="text-2xl text-gray-600 mb-12 text-center">
            We're here to support you every day
          </p>

          <div className="space-y-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-white rounded-3xl p-6 shadow-sm">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-4 rounded-2xl mr-4">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-lg text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="pb-8">
          <Button
            onClick={() => navigate("/elder/home")}
            className="w-full h-20 text-2xl font-bold rounded-3xl"
          >
            Let's Get Started
          </Button>
        </div>
      </div>
    </MobileScreen>
  );
}
