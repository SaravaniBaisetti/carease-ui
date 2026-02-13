import { useState } from "react";
import { useNavigate } from "react-router";
import { Pill, Clock, Volume2, Check } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { Button } from "../../components/ui/button";

export function MedicineReminderScreen() {
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => {
      navigate("/elder/home");
    }, 2000);
  };

  return (
    <MobileScreen>
      <div className="flex flex-col h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        {/* Header */}
        <header className="p-6 bg-white">
          <button className="p-3 bg-blue-100 rounded-full float-right">
            <Volume2 className="w-7 h-7 text-blue-600" />
          </button>
          <div className="clear-both" />
        </header>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          {!confirmed ? (
            <>
              <div className="bg-blue-500 p-8 rounded-full mb-8 animate-pulse">
                <Pill className="w-24 h-24 text-white" />
              </div>

              <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
                Time for Medicine
              </h1>

              <div className="bg-white rounded-3xl p-8 mb-8 w-full shadow-lg">
                <div className="text-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Blood Pressure Pill
                  </h2>
                  <p className="text-2xl text-gray-600">Take 1 tablet</p>
                </div>

                <div className="flex items-center justify-center text-blue-600 mb-4">
                  <Clock className="w-8 h-8 mr-3" />
                  <span className="text-3xl font-semibold">2:00 PM</span>
                </div>

                <div className="bg-blue-50 rounded-2xl p-6">
                  <p className="text-xl text-gray-700 text-center">
                    Take with water after food
                  </p>
                </div>
              </div>

              <div className="w-full space-y-4">
                <Button
                  onClick={handleConfirm}
                  className="w-full h-20 text-2xl font-bold"
                >
                  <Check className="w-8 h-8 mr-3" />
                  I've Taken It
                </Button>

                <Button
                  onClick={() => navigate("/elder/home")}
                  variant="outline"
                  className="w-full h-16 text-xl"
                >
                  Remind Me in 10 Minutes
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="bg-green-500 p-8 rounded-full mb-8 mx-auto w-40 h-40 flex items-center justify-center">
                <Check className="w-24 h-24 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Well Done!
              </h1>
              <p className="text-2xl text-gray-600">
                Medicine taken successfully
              </p>
            </div>
          )}
        </div>
      </div>
    </MobileScreen>
  );
}
