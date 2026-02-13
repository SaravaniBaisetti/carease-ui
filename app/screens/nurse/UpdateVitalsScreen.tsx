import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Activity, Heart, Droplet, Thermometer, Weight, Save } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";

export function UpdateVitalsScreen() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [vitals, setVitals] = useState({
    bloodPressureSystolic: "128",
    bloodPressureDiastolic: "82",
    heartRate: "72",
    bloodSugar: "108",
    temperature: "98.6",
    weight: "165",
    oxygenSaturation: "97",
  });

  const [notes, setNotes] = useState("");

  const handleSave = () => {
    // Save vitals logic
    navigate("/nurse/assigned-elders");
  };

  const vitalFields = [
    {
      id: "bloodPressure",
      label: "Blood Pressure (mmHg)",
      icon: Activity,
      fields: [
        { key: "bloodPressureSystolic", placeholder: "Systolic", type: "number" },
        { key: "bloodPressureDiastolic", placeholder: "Diastolic", type: "number" },
      ],
      color: "text-red-600 bg-red-100",
    },
    {
      id: "heartRate",
      label: "Heart Rate (bpm)",
      icon: Heart,
      fields: [{ key: "heartRate", placeholder: "72", type: "number" }],
      color: "text-pink-600 bg-pink-100",
    },
    {
      id: "bloodSugar",
      label: "Blood Sugar (mg/dL)",
      icon: Droplet,
      fields: [{ key: "bloodSugar", placeholder: "108", type: "number" }],
      color: "text-blue-600 bg-blue-100",
    },
    {
      id: "temperature",
      label: "Temperature (°F)",
      icon: Thermometer,
      fields: [{ key: "temperature", placeholder: "98.6", type: "number", step: "0.1" }],
      color: "text-orange-600 bg-orange-100",
    },
    {
      id: "weight",
      label: "Weight (lbs)",
      icon: Weight,
      fields: [{ key: "weight", placeholder: "165", type: "number" }],
      color: "text-purple-600 bg-purple-100",
    },
    {
      id: "oxygenSaturation",
      label: "Oxygen Saturation (%)",
      icon: Activity,
      fields: [{ key: "oxygenSaturation", placeholder: "97", type: "number" }],
      color: "text-green-600 bg-green-100",
    },
  ];

  return (
    <MobileScreen>
      <TopNav title="Update Vitals" showBack />

      <div className="p-6">
        {/* Patient Info */}
        <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
              MT
            </div>
            <div>
              <h2 className="text-xl font-bold">Margaret Thompson</h2>
              <p className="text-blue-100">85 years • MT-4821</p>
            </div>
          </div>
        </div>

        {/* Last Recorded */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-blue-900 mb-1">
            <strong>Last vitals recorded:</strong> 2 days ago
          </p>
          <p className="text-sm text-blue-700">BP: 125/80 • HR: 68 bpm • BS: 105 mg/dL</p>
        </div>

        {/* Vitals Form */}
        <div className="space-y-6 mb-6">
          {vitalFields.map((field) => {
            const Icon = field.icon;
            return (
              <div key={field.id} className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-center mb-3">
                  <div className={`p-2 rounded-lg mr-3 ${field.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <Label className="text-base font-semibold">{field.label}</Label>
                </div>
                <div className={field.fields.length > 1 ? "grid grid-cols-2 gap-3" : ""}>
                  {field.fields.map((inputField) => (
                    <Input
                      key={inputField.key}
                      type={inputField.type}
                      step={inputField.step}
                      value={vitals[inputField.key as keyof typeof vitals]}
                      onChange={(e) =>
                        setVitals({
                          ...vitals,
                          [inputField.key]: e.target.value,
                        })
                      }
                      placeholder={inputField.placeholder}
                      className="h-12 text-base"
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Medical Notes */}
        <div className="mb-6">
          <Label htmlFor="notes" className="text-base mb-2 block font-semibold">
            Medical Notes (Optional)
          </Label>
          <Textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any observations, symptoms, or recommendations..."
            className="min-h-32 text-base"
          />
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button onClick={handleSave} className="w-full h-14 text-base">
            <Save className="w-5 h-5 mr-2" />
            Save Vitals
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/nurse/assigned-elders")}
            className="w-full h-12 text-base"
          >
            Cancel
          </Button>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-gray-50 border border-gray-200 rounded-xl p-4">
          <p className="text-sm text-gray-700">
            <strong>Note:</strong> All vital sign updates will be immediately visible to the
            assigned caregiver and family members.
          </p>
        </div>
      </div>
    </MobileScreen>
  );
}
