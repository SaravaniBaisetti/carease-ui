import { useNavigate } from "react-router";
import { AlertCircle, MapPin, Phone, Clock, Navigation, MessageCircle } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { Button } from "../../components/ui/button";

export function SOSDetailScreen() {
  const navigate = useNavigate();

  return (
    <MobileScreen>
      <TopNav title="SOS Alert Details" showBack />

      <div className="p-6">
        {/* Alert Status */}
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
          <div className="flex items-start mb-4">
            <div className="bg-red-600 p-3 rounded-full mr-4 animate-pulse">
              <AlertCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Active SOS Alert</h2>
              <p className="text-gray-600 mt-1">Triggered 2 minutes ago</p>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-gray-600 mr-2" />
              <span className="text-gray-900 font-medium">14:32 PM - Feb 11, 2026</span>
            </div>
          </div>
        </div>

        {/* Elder Information */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Elder Information</h3>
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center text-purple-700 font-bold text-xl mr-4">
              MT
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-900">Margaret Thompson</h4>
              <p className="text-sm text-gray-600">85 years old</p>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-sm text-gray-600 mb-1">Medical Conditions</p>
            <p className="text-sm font-medium text-gray-900">Hypertension, Diabetes Type 2</p>
          </div>
        </div>

        {/* Location Map Placeholder */}
        <div className="bg-white rounded-xl border border-gray-200 mb-6 overflow-hidden">
          <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 relative flex items-center justify-center">
            <MapPin className="w-16 h-16 text-blue-600" />
          </div>
          <div className="p-4">
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-gray-600 mr-2 mt-0.5" />
              <div>
                <p className="font-semibold text-gray-900">Current Location</p>
                <p className="text-sm text-gray-600 mt-1">123 Oak Street, Apt 4B</p>
                <p className="text-sm text-gray-600">Springfield, IL 62701</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-lg">
            <Phone className="w-6 h-6 mr-2" />
            Call Margaret
          </Button>

          <Button variant="outline" className="w-full h-14 text-lg">
            <MessageCircle className="w-6 h-6 mr-2" />
            Send Message
          </Button>

          <Button variant="outline" className="w-full h-14 text-lg">
            <Navigation className="w-6 h-6 mr-2" />
            Get Directions
          </Button>

          <Button
            onClick={() => navigate("/caregiver/alerts")}
            variant="outline"
            className="w-full h-14 text-lg border-green-600 text-green-600 hover:bg-green-50"
          >
            Mark as Resolved
          </Button>
        </div>
      </div>
    </MobileScreen>
  );
}
