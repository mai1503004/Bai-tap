"use client"

import { LayoutDashboard, BookOpen, User, LogOut } from "lucide-react"

export default function Sidebar() {
  const menuItems = [
    { icon: LayoutDashboard, label: "Bảng điều khiển", href: "#" },
    { icon: BookOpen, label: "Khoá học của tôi", href: "#" },
    { icon: User, label: "Hồ sơ", href: "#" },
  ]

  return (
    <aside className="w-64 bg-gradient-to-b from-white to-[#A8D8E8] border-r border-border shadow-sm">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">E</span>
          </div>
          <h1 className="text-2xl font-bold text-primary">EduHub</h1>
        </div>
      </div>

      <nav className="px-4 py-6 space-y-2">
        {menuItems.map((item, index) => (
          <a
            key={index}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              item.active ? "bg-blue-50 text-primary font-medium" : "text-sidebar-foreground hover:bg-muted"
            }`}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>
      <div className="absolute bottom-6 left-4 right-4">
        <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-foreground hover:bg-muted transition-colors">
          <LogOut size={20} />
          <span>Đăng xuất</span>
        </button>
      </div>
    </aside>
  )
}
