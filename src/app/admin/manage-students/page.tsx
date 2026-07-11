"use client";

import Topbar from "@/components/Topbar";
import { motion } from "framer-motion";
import { Search, Plus, Edit2, Trash2 } from "lucide-react";

export default function ManageStudents() {
  return (
    <div>
      <Topbar title="Manage Students" userName="Admin User" role="admin" />

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary text-sm"
              placeholder="Search by name or ID..."
            />
          </div>
          <select className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-primary focus:border-primary bg-white">
            <option value="">All Classes</option>
            <option value="10">Grade 10</option>
            <option value="11">Grade 11</option>
            <option value="12">Grade 12</option>
          </select>
        </div>
        <button className="flex items-center px-4 py-2.5 bg-primary text-white rounded-xl hover:bg-secondary transition-colors text-sm font-medium shadow-sm w-full md:w-auto justify-center">
          <Plus className="h-5 w-5 mr-2" />
          Add Student
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
                <th className="px-6 py-4 font-medium">ID</th>
                <th className="px-6 py-4 font-medium">Student Name</th>
                <th className="px-6 py-4 font-medium">Class/Grade</th>
                <th className="px-6 py-4 font-medium">Parent Name</th>
                <th className="px-6 py-4 font-medium">Contact</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {[
                { id: "#STU-101", name: "Alex Morgan", class: "10 - A", parent: "David Morgan", contact: "+1 555-0101" },
                { id: "#STU-102", name: "Sarah Jenkins", class: "8 - B", parent: "Mark Jenkins", contact: "+1 555-0202" },
              ].map((student) => (
                <tr key={student.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-primary">{student.id}</td>
                  <td className="px-6 py-4 flex items-center font-medium text-gray-900">
                    <img src={`https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=f0f4f8&color=4361ee`} className="w-8 h-8 rounded-full mr-3" alt="" />
                    {student.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">{student.class}</td>
                  <td className="px-6 py-4 text-gray-600">{student.parent}</td>
                  <td className="px-6 py-4 text-gray-600">{student.contact}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
