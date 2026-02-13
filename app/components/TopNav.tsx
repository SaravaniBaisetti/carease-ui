import { ArrowLeft, Menu } from "lucide-react";
import { useNavigate } from "react-router";

interface TopNavProps {
  title: string;
  showBack?: boolean;
  showMenu?: boolean;
  onMenuClick?: () => void;
}

export function TopNav({ title, showBack = false, showMenu = false, onMenuClick }: TopNavProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 bg-white border-b border-gray-200 z-10">
      <div className="max-w-md mx-auto flex items-center justify-between h-14 px-4">
        {showBack ? (
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 rounded-lg active:bg-gray-100"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        ) : (
          <div className="w-10" />
        )}
        
        <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
        
        {showMenu ? (
          <button
            onClick={onMenuClick}
            className="p-2 -mr-2 rounded-lg active:bg-gray-100"
          >
            <Menu className="w-6 h-6" />
          </button>
        ) : (
          <div className="w-10" />
        )}
      </div>
    </header>
  );
}
