import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, UserPlus, QrCode } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { TopNav } from "../../components/TopNav";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

export function LinkElderScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const suggestions = [
    { id: "1", name: "Margaret Thompson", code: "MT-4821" },
    { id: "2", name: "Robert Chen", code: "RC-3492" },
    { id: "3", name: "Dorothy Williams", code: "DW-7156" },
  ];

  const handleLink = (elderName: string) => {
    // Navigate to dashboard based on role
    navigate("/caregiver/dashboard");
  };

  return (
    <MobileScreen>
      <TopNav title="Link to Elder" showBack />
      
      <div className="p-6">
        <div className="mb-6">
          <p className="text-lg text-gray-600 mb-6">
            Connect with the elder you'll be caring for
          </p>

          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or code"
              className="pl-10 h-12 text-lg"
            />
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-3">SUGGESTED ELDERS</h2>
          <div className="space-y-3">
            {suggestions.map((elder) => (
              <div
                key={elder.id}
                className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200"
              >
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{elder.name}</h3>
                  <p className="text-sm text-gray-500">Code: {elder.code}</p>
                </div>
                <Button
                  onClick={() => handleLink(elder.name)}
                  size="sm"
                  className="h-10"
                >
                  <UserPlus className="w-4 h-4 mr-1" />
                  Link
                </Button>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <Button
            variant="outline"
            className="w-full h-14 text-lg"
            onClick={() => {}}
          >
            <QrCode className="w-6 h-6 mr-2" />
            Scan QR Code
          </Button>
        </div>
      </div>
    </MobileScreen>
  );
}
