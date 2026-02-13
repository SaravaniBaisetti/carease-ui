import { ReactNode } from "react";

interface MobileScreenProps {
  children: ReactNode;
  className?: string;
}

export function MobileScreen({ children, className = "" }: MobileScreenProps) {
  return (
    <div className={`min-h-screen bg-gray-50 max-w-md mx-auto ${className}`}>
      {children}
    </div>
  );
}
