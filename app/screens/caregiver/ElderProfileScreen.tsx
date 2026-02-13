import { Phone, Mail, MapPin, Calendar, Heart, AlertTriangle } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { Button } from "../../components/ui/button";

export function ElderProfileScreen() {
  const elderInfo = {
    name: "Margaret Thompson",
    age: 85,
    code: "MT-4821",
    phone: "+1 (555) 123-4567",
    email: "margaret.t@email.com",
    address: "123 Oak Street, Apt 4B\nSpringfield, IL 62701",
    emergencyContact: {
      name: "Robert Thompson (Son)",
      phone: "+1 (555) 987-6543",
    },
    conditions: ["Hypertension", "Diabetes Type 2", "Osteoarthritis"],
    allergies: ["Penicillin", "Shellfish"],
    bloodType: "O+",
    doctor: {
      name: "Dr. Emily Smith",
      specialty: "Cardiology",
      phone: "+1 (555) 246-8135",
    },
  };

  return (
    <MobileScreen>
      <TopNav title="Elder Profile" showBack />

      <div className="p-6">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl p-6 text-white mb-6">
          <div className="flex items-center mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-3xl mr-4">
              MT
            </div>
            <div>
              <h1 className="text-2xl font-bold">{elderInfo.name}</h1>
              <p className="text-blue-100">{elderInfo.age} years old</p>
              <p className="text-sm text-blue-100 mt-1">Code: {elderInfo.code}</p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Contact Information</h2>
          <div className="space-y-3">
            <div className="flex items-start">
              <Phone className="w-5 h-5 text-gray-500 mr-3 mt-0.5" />
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="font-medium text-gray-900">{elderInfo.phone}</p>
              </div>
            </div>
            <div className="flex items-start">
              <Mail className="w-5 h-5 text-gray-500 mr-3 mt-0.5" />
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium text-gray-900">{elderInfo.email}</p>
              </div>
            </div>
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-gray-500 mr-3 mt-0.5" />
              <div>
                <p className="text-sm text-gray-600">Address</p>
                <p className="font-medium text-gray-900 whitespace-pre-line">
                  {elderInfo.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
          <h2 className="font-semibold text-gray-900 mb-3 flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
            Emergency Contact
          </h2>
          <div className="space-y-2">
            <p className="font-medium text-gray-900">{elderInfo.emergencyContact.name}</p>
            <p className="text-gray-700">{elderInfo.emergencyContact.phone}</p>
          </div>
          <Button variant="outline" className="w-full mt-3 border-red-600 text-red-600">
            <Phone className="w-4 h-4 mr-2" />
            Call Emergency Contact
          </Button>
        </div>

        {/* Medical Information */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4">
          <h2 className="font-semibold text-gray-900 mb-4">Medical Information</h2>
          
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Medical Conditions</p>
            <div className="flex flex-wrap gap-2">
              {elderInfo.conditions.map((condition, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                >
                  {condition}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">Allergies</p>
            <div className="flex flex-wrap gap-2">
              {elderInfo.allergies.map((allergy, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm"
                >
                  {allergy}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">Blood Type</p>
            <p className="font-medium text-gray-900">{elderInfo.bloodType}</p>
          </div>
        </div>

        {/* Primary Doctor */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <h2 className="font-semibold text-gray-900 mb-3 flex items-center">
            <Heart className="w-5 h-5 text-blue-600 mr-2" />
            Primary Doctor
          </h2>
          <div className="space-y-2">
            <p className="font-medium text-gray-900">{elderInfo.doctor.name}</p>
            <p className="text-sm text-gray-600">{elderInfo.doctor.specialty}</p>
            <p className="text-gray-700">{elderInfo.doctor.phone}</p>
          </div>
        </div>
      </div>
    </MobileScreen>
  );
}
