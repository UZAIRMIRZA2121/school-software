"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSidebar } from "./SidebarProvider";
import { 
  LayoutDashboard, 
  UserPlus, 
  Users, 
  CalendarCheck, 
  Receipt, 
  LogOut, 
  GraduationCap
} from "lucide-react";

interface SidebarProps {
  role: "admin" | "teacher" | "parent";
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();

  const getLinks = () => {
    switch (role) {
      case "admin":
        return [
          { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
          { name: "Add Staff", href: "/admin/add-staff", icon: UserPlus },
          { name: "Manage Students", href: "/admin/manage-students", icon: Users },
          { name: "Attendance", href: "/admin/attendance", icon: CalendarCheck },
          { name: "Fee Management", href: "/admin/fee-management", icon: Receipt },
        ];
      case "teacher":
        return [
          { name: "My Classes", href: "/teacher/dashboard", icon: LayoutDashboard },
          { name: "Mark Attendance", href: "/teacher/class-attendance", icon: CalendarCheck },
        ];
      case "parent":
        return [
          { name: "Overview", href: "/parent/dashboard", icon: LayoutDashboard },
          { name: "Fee Details", href: "/parent/view-fees", icon: Receipt },
        ];
    }
  };

  const getThemeColor = () => {
    switch (role) {
      case "admin": return "text-primary";
      case "teacher": return "text-info";
      case "parent": return "text-pink-500";
    }
  };

  const getBgTheme = () => {
    switch (role) {
      case "admin": return "bg-gray-900";
      case "teacher": return "bg-slate-800";
      case "parent": return "bg-purple-900";
    }
  };

  const { isOpen, close } = useSidebar();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
          onClick={close}
        />
      )}
      
      {/* Sidebar */}
      <div 
        className={`h-screen w-64 ${getBgTheme()} text-white fixed top-0 left-0 z-50 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
      <div className="p-6 flex flex-col items-center justify-center border-b border-white/10">
        <GraduationCap size={48} className={getThemeColor()} />
        <h2 className="mt-4 text-xl font-bold tracking-wider">SOFTSCHOOL {role.toUpperCase()}</h2>
      </div>
      
      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
        {getLinks().map((link) => {
          const isActive = pathname === link.href;
          const Icon = link.icon;
          return (
            <Link 
              key={link.name} 
              href={link.href}
              className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? "bg-white/10 text-white font-medium" 
                  : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
              }`}
            >
              <Icon className={`mr-3 h-5 w-5 ${isActive ? getThemeColor() : ""}`} />
              {link.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <Link 
          href="/" 
          className="flex items-center px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Logout
        </Link>
      </div>
    </div>
    </>
  );
}
