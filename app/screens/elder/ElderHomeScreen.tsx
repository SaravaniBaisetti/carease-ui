import { useNavigate } from "react-router";
import { Clock, Pill, Calendar, AlertCircle, Volume2 } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { Button } from "../../components/ui/button";

export function ElderHomeScreen() {
  const navigate = useNavigate();

  const handleSOS = () => {
    navigate("/elder/sos-active");
  };

  return (
    <MobileScreen>
      <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Header */}
        <header className="p-6 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div>
              <p className="text-lg text-gray-600">Good morning</p>
              <h1 className="text-3xl font-bold text-gray-900">Margaret</h1>
            </div>
            <button className="p-3 bg-blue-100 rounded-full">
              <Volume2 className="w-7 h-7 text-blue-600" />
            </button>
          </div>
          <p className="text-xl text-gray-500">Wednesday, Feb 11</p>
        </header>

        {/* Main Content */}
        <div className="flex-1 p-6 overflow-y-auto pb-32">
          {/* Next Medicine */}
          <div className="bg-white rounded-3xl p-6 mb-4 border-2 border-blue-200 shadow-sm">
            <div className="flex items-start mb-4">
              <div className="bg-blue-100 p-3 rounded-2xl mr-4">
                <Pill className="w-8 h-8 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Next Medicine</h2>
                <p className="text-xl text-gray-600">Blood Pressure Pill</p>
              </div>
            </div>
            <div className="flex items-center text-blue-600 mb-4">
              <Clock className="w-6 h-6 mr-2" />
              <span className="text-2xl font-semibold">2:00 PM (in 3 hours)</span>
            </div>
            <Button
              onClick={() => navigate("/elder/medicine-reminder")}
              className="w-full h-16 text-xl"
            >
              View Details
            </Button>
          </div>

          {/* Next Appointment */}
          <div className="bg-white rounded-3xl p-6 mb-4 shadow-sm">
            <div className="flex items-start mb-4">
              <div className="bg-green-100 p-3 rounded-2xl mr-4">
                <Calendar className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Next Appointment</h2>
                <p className="text-xl text-gray-600">Dr. Smith - Cardiology</p>
                <p className="text-lg text-gray-500 mt-2">Tomorrow at 10:00 AM</p>
              </div>
            </div>
          </div>

          {/* Daily Check-in */}
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <div className="flex items-start mb-4">
              <div className="bg-purple-100 p-3 rounded-2xl mr-4">
                <AlertCircle className="w-8 h-8 text-purple-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Daily Check-in</h2>
                <p className="text-xl text-gray-600">How are you feeling today?</p>
              </div>
            </div>
            <Button
              onClick={() => navigate("/elder/wellbeing-check")}
              variant="outline"
              className="w-full h-16 text-xl"
            >
              Start Check-in
            </Button>
          </div>
        </div>

        {/* Fixed SOS Button */}
        <div className="fixed bottom-6 left-0 right-0 px-6 max-w-md mx-auto">
          <Button
            onClick={handleSOS}
            className="w-full h-20 bg-red-600 hover:bg-red-700 text-white rounded-3xl shadow-2xl"
          >
            <AlertCircle className="w-10 h-10 mr-3" />
            <span className="text-3xl font-bold">SOS - Help</span>
          </Button>
        </div>
      </div>
    </MobileScreen>
  );
}
