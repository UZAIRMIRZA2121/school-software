import Sidebar from "@/components/Sidebar";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar role="teacher" />
      <div className="flex-1 w-full md:ml-64 overflow-y-auto">
        <main className="p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
