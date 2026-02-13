import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { ArrowLeft, Phone } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../../components/ui/input-otp";

export function LoginScreen() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const role = searchParams.get("role") || "elder";
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSendOTP = () => {
    if (phoneNumber.length >= 10) {
      setStep("otp");
    }
  };

  const handleVerifyOTP = (otp: string) => {
    if (otp.length === 6) {
      // Navigate based on role
      if (role === "caregiver" || role === "family") {
        navigate("/link-elder");
      } else if (role === "elder") {
        navigate("/elder/home");
      } else if (role === "nurse") {
        navigate("/nurse/assigned-elders");
      }
    }
  };

  return (
    <MobileScreen className="bg-white">
      <div className="flex flex-col h-screen">
        <header className="flex items-center p-4">
          <button
            onClick={() => step === "otp" ? setStep("phone") : navigate("/role-selection")}
            className="p-2 -ml-2 rounded-lg active:bg-gray-100"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-1 px-6 pt-8">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {step === "phone" ? "Enter Phone Number" : "Verify OTP"}
            </h1>
            <p className="text-lg text-gray-600">
              {step === "phone"
                ? "We'll send you a verification code"
                : `Enter the 6-digit code sent to ${phoneNumber}`}
            </p>
          </div>

          {step === "phone" ? (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 rounded-lg">
                    <Phone className="w-5 h-5 text-gray-600" />
                    <span className="text-lg">+1</span>
                  </div>
                  <Input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="(555) 000-0000"
                    className="flex-1 text-lg h-12"
                  />
                </div>
              </div>

              <Button
                onClick={handleSendOTP}
                disabled={phoneNumber.length < 10}
                className="w-full h-14 text-lg"
              >
                Send Verification Code
              </Button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  onChange={(value) => handleVerifyOTP(value)}
                  className="gap-3"
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} className="w-12 h-14 text-2xl" />
                    <InputOTPSlot index={1} className="w-12 h-14 text-2xl" />
                    <InputOTPSlot index={2} className="w-12 h-14 text-2xl" />
                    <InputOTPSlot index={3} className="w-12 h-14 text-2xl" />
                    <InputOTPSlot index={4} className="w-12 h-14 text-2xl" />
                    <InputOTPSlot index={5} className="w-12 h-14 text-2xl" />
                  </InputOTPGroup>
                </InputOTP>
              </div>

              <div className="text-center">
                <button className="text-blue-600 font-medium">
                  Resend Code
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </MobileScreen>
  );
}
