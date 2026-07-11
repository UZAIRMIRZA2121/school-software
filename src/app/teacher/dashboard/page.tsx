"use client";

import Topbar from "@/components/Topbar";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function TeacherDashboard() {
  return (
    <div>
      <Topbar title="My Classes" userName="John Anderson" role="teacher" />

      <h2 className="text-xl font-bold text-gray-800 mb-6">Today's Schedule</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-info relative overflow-hidden group hover:shadow-md transition-all"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Mathematics</h3>
              <p className="text-gray-500 text-sm">Grade 10 A</p>
            </div>
            <div className="flex items-center text-info bg-info/10 px-3 py-1 rounded-full text-sm font-medium">
              <Clock className="w-4 h-4 mr-1" />
              09:00 AM
            </div>
          </div>
          <div className="mb-6">
            <p className="text-sm text-gray-600"><span className="font-medium text-gray-900">Topic:</span> Algebra II</p>
          </div>
          <button className="w-full py-2 bg-info/10 text-info hover:bg-info hover:text-white rounded-xl font-medium transition-colors text-sm">
            Mark Attendance
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 shadow-sm border-l-4 border-gray-300 relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Mathematics</h3>
              <p className="text-gray-500 text-sm">Grade 11 B</p>
            </div>
            <div className="flex items-center text-gray-500 bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
              <Clock className="w-4 h-4 mr-1" />
              11:30 AM
            </div>
          </div>
          <div className="mb-6">
            <p className="text-sm text-gray-600"><span className="font-medium text-gray-900">Topic:</span> Calculus Intro</p>
          </div>
          <button className="w-full py-2 bg-gray-100 text-gray-400 rounded-xl font-medium cursor-not-allowed text-sm">
            Upcoming
          </button>
        </motion.div>
      </div>
    </div>
  );
}
