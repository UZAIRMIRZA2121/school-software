"use client";

import { Bell, Menu } from "lucide-react";
import { useSidebar } from "./SidebarProvider";

interface TopbarProps {
  title: string;
  userName: string;
  role: "admin" | "teacher" | "parent";
}

export default function Topbar({ title, userName, role }: TopbarProps) {
  const getThemeColor = () => {
    switch (role) {
      case "admin": return "4361ee"; // primary
      case "teacher": return "4895ef"; // info
      case "parent": return "f72585"; // pink
    }
  };

  const { toggle } = useSidebar();

  return (
    <div className="bg-white px-4 md:px-8 py-4 rounded-xl md:rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex justify-between items-center mb-6 md:mb-8">
      <div className="flex items-center">
        <button 
          onClick={toggle}
          className="mr-4 p-2 -ml-2 text-gray-500 hover:text-primary transition-colors md:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">{title}</h1>
          <p className="text-sm text-gray-500 mt-1 hidden sm:block">Welcome back, {userName}</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="relative text-gray-500 hover:text-primary transition-colors">
          <Bell className="h-6 w-6" />
          <span className="absolute top-0 right-0 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-gray-100 cursor-pointer hover:border-primary transition-colors">
          <img 
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=${getThemeColor()}&color=fff`} 
            alt={userName} 
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
