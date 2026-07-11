"use client";

import Topbar from "@/components/Topbar";
import { motion } from "framer-motion";
import { Users, UserCheck, CalendarCheck, Coins } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Students", value: "1,245", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Total Teachers", value: "84", icon: UserCheck, color: "text-pink-600", bg: "bg-pink-100" },
    { title: "Today's Attendance", value: "92%", icon: CalendarCheck, color: "text-green-600", bg: "bg-green-100" },
    { title: "Fees Collected", value: "$45K", icon: Coins, color: "text-yellow-600", bg: "bg-yellow-100" },
  ];

  return (
    <div>
      <Topbar title="Dashboard Overview" userName="Admin User" role="admin" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.title}</p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</h3>
                </div>
                <div className={`p-4 rounded-xl ${stat.bg}`}>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Recent Admissions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm">
                  <th className="px-6 py-3 font-medium">ID</th>
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Grade</th>
                  <th className="px-6 py-3 font-medium">Date</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {[
                  { id: "#STU-101", name: "Alex Morgan", grade: "10th Grade", date: "Oct 24, 2026", status: "Active" },
                  { id: "#STU-102", name: "Sarah Jenkins", grade: "8th Grade", date: "Oct 23, 2026", status: "Active" },
                  { id: "#STU-103", name: "Michael Tom", grade: "12th Grade", date: "Oct 22, 2026", status: "Pending" },
                ].map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-900">{student.id}</td>
                    <td className="px-6 py-4 flex items-center">
                      <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=random&color=fff`} className="w-8 h-8 rounded-full mr-3" alt="" />
                      {student.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{student.grade}</td>
                    <td className="px-6 py-4 text-gray-600">{student.date}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        student.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl shadow-sm border border-gray-100"
        >
          <div className="px-6 py-5 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-800">Notice Board</h3>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex space-x-4">
              <div className="flex-shrink-0 w-14 h-14 bg-primary/10 rounded-xl flex flex-col items-center justify-center text-primary">
                <span className="text-lg font-bold">25</span>
                <span className="text-xs uppercase font-semibold">Oct</span>
              </div>
              <div>
                <h4 className="text-md font-bold text-gray-800">Science Fair 2026</h4>
                <p className="text-sm text-gray-500 mt-1">Annual science fair for grades 8-12 in main hall.</p>
              </div>
            </div>
            <div className="flex space-x-4">
              <div className="flex-shrink-0 w-14 h-14 bg-pink-500/10 rounded-xl flex flex-col items-center justify-center text-pink-600">
                <span className="text-lg font-bold">01</span>
                <span className="text-xs uppercase font-semibold">Nov</span>
              </div>
              <div>
                <h4 className="text-md font-bold text-gray-800">Term Fees Due</h4>
                <p className="text-sm text-gray-500 mt-1">Last date for 2nd term fee submission.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
