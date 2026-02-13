import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Heart } from "lucide-react";
import { MobileScreen } from "../../components/MobileScreen";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/directory");
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <MobileScreen className="bg-gradient-to-br from-blue-500 to-blue-700">
      <div className="flex flex-col items-center justify-center h-screen text-white">
        <div className="bg-white/20 p-6 rounded-3xl mb-6">
          <Heart className="w-20 h-20" />
        </div>
        <h1 className="text-4xl font-bold mb-2">CareEase</h1>
        <p className="text-lg text-blue-100">Caring Together</p>
      </div>
    </MobileScreen>
  );
}