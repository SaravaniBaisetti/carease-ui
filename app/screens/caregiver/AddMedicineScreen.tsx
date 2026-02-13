import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Trash2 } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";

export function AddMedicineScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    name: isEditing ? "Lisinopril" : "",
    dosage: isEditing ? "10mg" : "",
    purpose: isEditing ? "Blood Pressure" : "",
    instructions: isEditing ? "Take with water after food" : "",
    times: isEditing ? ["08:00", "20:00"] : [""],
  });

  const handleAddTime = () => {
    setFormData({
      ...formData,
      times: [...formData.times, ""],
    });
  };

  const handleRemoveTime = (index: number) => {
    const newTimes = formData.times.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      times: newTimes.length > 0 ? newTimes : [""],
    });
  };

  const handleTimeChange = (index: number, value: string) => {
    const newTimes = [...formData.times];
    newTimes[index] = value;
    setFormData({
      ...formData,
      times: newTimes,
    });
  };

  const handleSave = () => {
    navigate("/caregiver/medicines");
  };

  return (
    <MobileScreen>
      <TopNav title={isEditing ? "Edit Medicine" : "Add Medicine"} showBack />

      <div className="p-6">
        <div className="space-y-6">
          {/* Medicine Name */}
          <div>
            <Label htmlFor="name" className="text-base mb-2">
              Medicine Name *
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Lisinopril"
              className="h-12 text-base"
            />
          </div>

          {/* Dosage */}
          <div>
            <Label htmlFor="dosage" className="text-base mb-2">
              Dosage *
            </Label>
            <Input
              id="dosage"
              value={formData.dosage}
              onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
              placeholder="e.g., 10mg"
              className="h-12 text-base"
            />
          </div>

          {/* Purpose */}
          <div>
            <Label htmlFor="purpose" className="text-base mb-2">
              Purpose
            </Label>
            <Input
              id="purpose"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              placeholder="e.g., Blood Pressure"
              className="h-12 text-base"
            />
          </div>

          {/* Schedule */}
          <div>
            <Label className="text-base mb-2">Schedule Times *</Label>
            <div className="space-y-3">
              {formData.times.map((time, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    type="time"
                    value={time}
                    onChange={(e) => handleTimeChange(index, e.target.value)}
                    className="flex-1 h-12 text-base"
                  />
                  {formData.times.length > 1 && (
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleRemoveTime(index)}
                      className="h-12 w-12"
                    >
                      <Trash2 className="w-5 h-5 text-red-600" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              onClick={handleAddTime}
              className="w-full mt-3 h-10"
            >
              + Add Another Time
            </Button>
          </div>

          {/* Instructions */}
          <div>
            <Label htmlFor="instructions" className="text-base mb-2">
              Instructions
            </Label>
            <Textarea
              id="instructions"
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              placeholder="e.g., Take with water after food"
              className="min-h-24 text-base"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 space-y-3">
            <Button onClick={handleSave} className="w-full h-12 text-base">
              {isEditing ? "Update Medicine" : "Add Medicine"}
            </Button>

            {isEditing && (
              <Button
                variant="outline"
                className="w-full h-12 text-base border-red-600 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-5 h-5 mr-2" />
                Delete Medicine
              </Button>
            )}
          </div>
        </div>
      </div>
    </MobileScreen>
  );
}
