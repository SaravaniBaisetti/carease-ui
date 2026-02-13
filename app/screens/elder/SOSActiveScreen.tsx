import { useNavigate } from "react-router";
import { AlertCircle, MapPin, Phone, X } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { Button } from "../../components/ui/button";

export function SOSActiveScreen() {
  const navigate = useNavigate();

  return (
    <MobileScreen>
      <div className="flex flex-col h-screen bg-red-600">
        {/* Pulsing Alert Animation */}
        <div className="absolute inset-0 bg-red-600 animate-pulse opacity-20" />

        {/* Main Content */}
        <div className="relative flex-1 flex flex-col items-center justify-center p-6 text-white">
          <div className="bg-white/20 p-10 rounded-full mb-8 animate-pulse">
            <AlertCircle className="w-32 h-32" />
          </div>

          <h1 className="text-5xl font-bold mb-6 text-center">
            SOS Activated
          </h1>

          <p className="text-3xl mb-12 text-center">
            Help is on the way
          </p>

          {/* Status Cards */}
          <div className="w-full space-y-4 mb-8">
            <div className="bg-white/20 backdrop-blur rounded-3xl p-6">
              <div className="flex items-center mb-2">
                <Phone className="w-8 h-8 mr-3" />
                <span className="text-2xl font-semibold">Alert Sent</span>
              </div>
              <p className="text-xl ml-11">
                Sarah (Caregiver) notified
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur rounded-3xl p-6">
              <div className="flex items-center mb-2">
                <MapPin className="w-8 h-8 mr-3" />
                <span className="text-2xl font-semibold">Location Shared</span>
              </div>
              <p className="text-xl ml-11">
                123 Oak Street, Apt 4B
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="w-full space-y-4">
            <Button
              className="w-full h-20 bg-white text-red-600 hover:bg-gray-100 text-2xl font-bold"
            >
              <Phone className="w-8 h-8 mr-3" />
              Call Caregiver
            </Button>

            <Button
              onClick={() => navigate("/elder/home")}
              variant="outline"
              className="w-full h-16 bg-transparent border-2 border-white text-white hover:bg-white/10 text-xl"
            >
              <X className="w-6 h-6 mr-2" />
              Cancel SOS
            </Button>
          </div>
        </div>

        {/* Timer */}
        <div className="p-6 text-center">
          <p className="text-2xl text-white/80">
            Activated 2 minutes ago
          </p>
        </div>
      </div>
    </MobileScreen>
  );
}
