import { Link } from "react-router";
import { Plus, Pill, Clock, ChevronRight } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { BottomNav } from "../../components/BottomNav";
import { Button } from "../../components/ui/button";

export function MedicinesListScreen() {
  const medicines = [
    {
      id: "1",
      name: "Lisinopril",
      dosage: "10mg",
      purpose: "Blood Pressure",
      times: ["8:00 AM", "8:00 PM"],
      status: "active",
      instructions: "Take with water after food",
    },
    {
      id: "2",
      name: "Metformin",
      dosage: "500mg",
      purpose: "Diabetes",
      times: ["9:00 AM", "9:00 PM"],
      status: "active",
      instructions: "Take with meals",
    },
    {
      id: "3",
      name: "Aspirin",
      dosage: "81mg",
      purpose: "Heart Health",
      times: ["8:00 AM"],
      status: "active",
      instructions: "Take in the morning",
    },
    {
      id: "4",
      name: "Vitamin D",
      dosage: "1000 IU",
      purpose: "Supplement",
      times: ["8:00 AM"],
      status: "active",
      instructions: "Take with breakfast",
    },
  ];

  return (
    <MobileScreen>
      <TopNav title="Medicines" showBack={false} />

      <div className="p-6 pb-24">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-gray-600">Managing medicines for</p>
            <p className="font-semibold text-gray-900">Margaret Thompson</p>
          </div>
          <Link to="/caregiver/medicines/add">
            <Button className="h-10">
              <Plus className="w-5 h-5 mr-1" />
              Add
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {medicines.map((medicine) => (
            <Link
              key={medicine.id}
              to={`/caregiver/medicines/edit/${medicine.id}`}
              className="block"
            >
              <div className="bg-white rounded-xl border border-gray-200 p-4">
                <div className="flex items-start mb-3">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Pill className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">
                          {medicine.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {medicine.dosage} • {medicine.purpose}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-3 mt-3">
                  <div className="flex items-center mb-2">
                    <Clock className="w-4 h-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600 font-medium">Schedule:</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {medicine.times.map((time, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {time}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 italic">{medicine.instructions}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {medicines.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Pill className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Medicines Added</h3>
            <p className="text-gray-600 mb-6">Add medications to start tracking</p>
            <Link to="/caregiver/medicines/add">
              <Button>
                <Plus className="w-5 h-5 mr-2" />
                Add Medicine
              </Button>
            </Link>
          </div>
        )}
      </div>

      <BottomNav role="caregiver" />
    </MobileScreen>
  );
}
