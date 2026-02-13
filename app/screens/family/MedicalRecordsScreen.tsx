import { FileText, Download, Eye, Calendar, ChevronRight } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { BottomNav } from "../../components/BottomNav";

export function MedicalRecordsScreen() {
  const records = [
    {
      id: "1",
      title: "Cardiology Checkup Report",
      date: "Feb 9, 2026",
      doctor: "Dr. Emily Smith",
      type: "Lab Report",
      size: "2.4 MB",
    },
    {
      id: "2",
      title: "Blood Test Results",
      date: "Feb 5, 2026",
      doctor: "Springfield Medical Lab",
      type: "Lab Report",
      size: "1.8 MB",
    },
    {
      id: "3",
      title: "Medication History",
      date: "Feb 1, 2026",
      doctor: "Dr. Emily Smith",
      type: "Prescription",
      size: "856 KB",
    },
    {
      id: "4",
      title: "Physical Therapy Assessment",
      date: "Jan 28, 2026",
      doctor: "Dr. Michael Chen",
      type: "Assessment",
      size: "1.2 MB",
    },
    {
      id: "5",
      title: "Annual Health Summary",
      date: "Jan 15, 2026",
      doctor: "Dr. Emily Smith",
      type: "Summary",
      size: "3.1 MB",
    },
    {
      id: "6",
      title: "X-Ray Results - Knee",
      date: "Jan 10, 2026",
      doctor: "Springfield Radiology",
      type: "Imaging",
      size: "4.5 MB",
    },
  ];

  const categories = [
    { label: "All", count: 12, active: true },
    { label: "Lab Reports", count: 5, active: false },
    { label: "Prescriptions", count: 4, active: false },
    { label: "Imaging", count: 3, active: false },
  ];

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      "Lab Report": "bg-blue-100 text-blue-700",
      Prescription: "bg-green-100 text-green-700",
      Assessment: "bg-purple-100 text-purple-700",
      Summary: "bg-orange-100 text-orange-700",
      Imaging: "bg-red-100 text-red-700",
    };
    return colors[type] || "bg-gray-100 text-gray-700";
  };

  return (
    <MobileScreen>
      <TopNav title="Medical Records" showBack={false} />

      <div className="p-6 pb-24">
        <div className="mb-6">
          <p className="text-sm text-gray-600">Records for</p>
          <p className="text-lg font-semibold text-gray-900">Margaret Thompson</p>
        </div>

        {/* Category Filters */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-2 pb-2">
            {categories.map((category) => (
              <button
                key={category.label}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
                  category.active
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {category.label} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Records List */}
        <div className="space-y-3">
          {records.map((record) => (
            <div key={record.id} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-lg mr-3">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 mb-1">{record.title}</h3>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Calendar className="w-3 h-3 mr-1" />
                    {record.date}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{record.doctor}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-1 rounded-full ${getTypeColor(record.type)}`}>
                      {record.type}
                    </span>
                    <span className="text-xs text-gray-500">{record.size}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                <button className="flex-1 flex items-center justify-center px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium">
                  <Eye className="w-4 h-4 mr-1" />
                  View
                </button>
                <button className="flex-1 flex items-center justify-center px-4 py-2 bg-gray-50 text-gray-700 rounded-lg text-sm font-medium">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-900">
            <strong>Note:</strong> Medical records are read-only. Contact the caregiver to request
            updates or additional information.
          </p>
        </div>
      </div>

      <BottomNav role="family" />
    </MobileScreen>
  );
}
