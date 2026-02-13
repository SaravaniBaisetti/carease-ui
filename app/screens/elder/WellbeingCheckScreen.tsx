import { useState } from "react";
import { useNavigate } from "react-router";
import { Smile, Frown, Meh, Volume2, Check } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { Button } from "../../components/ui/button";

export function WellbeingCheckScreen() {
  const navigate = useNavigate();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const moods = [
    { id: "great", icon: Smile, label: "Great", color: "bg-green-500" },
    { id: "okay", icon: Meh, label: "Okay", color: "bg-yellow-500" },
    { id: "not-good", icon: Frown, label: "Not Good", color: "bg-red-500" },
  ];

  const handleComplete = () => {
    if (selectedMood) {
      setCompleted(true);
      setTimeout(() => {
        navigate("/elder/home");
      }, 2000);
    }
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
          {!completed ? (
            <>
              <h1 className="text-4xl font-bold text-gray-900 mb-4 text-center">
                Daily Check-in
              </h1>
              <p className="text-2xl text-gray-600 mb-12 text-center">
                How are you feeling today?
              </p>

              <div className="w-full space-y-6 mb-12">
                {moods.map((mood) => {
                  const Icon = mood.icon;
                  const isSelected = selectedMood === mood.id;
                  return (
                    <button
                      key={mood.id}
                      onClick={() => setSelectedMood(mood.id)}
                      className={`w-full flex items-center p-6 rounded-3xl transition-all ${
                        isSelected
                          ? `${mood.color} text-white shadow-xl scale-105`
                          : "bg-white text-gray-900 border-2 border-gray-200"
                      }`}
                    >
                      <div
                        className={`p-4 rounded-2xl mr-6 ${
                          isSelected ? "bg-white/20" : mood.color
                        }`}
                      >
                        <Icon
                          className={`w-12 h-12 ${
                            isSelected ? "text-white" : "text-white"
                          }`}
                        />
                      </div>
                      <span className="text-3xl font-bold">{mood.label}</span>
                    </button>
                  );
                })}
              </div>

              <Button
                onClick={handleComplete}
                disabled={!selectedMood}
                className="w-full h-20 text-2xl font-bold"
              >
                <Check className="w-8 h-8 mr-3" />
                Submit
              </Button>
            </>
          ) : (
            <div className="text-center">
              <div className="bg-green-500 p-8 rounded-full mb-8 mx-auto w-40 h-40 flex items-center justify-center">
                <Check className="w-24 h-24 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Thank You!
              </h1>
              <p className="text-2xl text-gray-600">
                Your response has been recorded
              </p>
            </div>
          )}
        </div>
      </div>
    </MobileScreen>
  );
}
