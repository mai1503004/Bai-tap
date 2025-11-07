"use client"

import type React from "react"
import { Search, Plus, Home } from "lucide-react" // ✅ thêm Home icon
import { useState, useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { LanguageSwitcher } from "@/components/ui/language-switcher"

export default function Header() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "")

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)

    startTransition(() => {
      if (value.trim()) {
        router.push(`/assignments?search=${encodeURIComponent(value)}`)
      } else {
        router.push("/assignments")
      }
    })
  }

  const handleAddClick = () => {
    router.push("/assignments/new")
  }

  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  return (
    <header className="bg-white border-b border-border shadow-sm">
      <div className="px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          {/* ✅ Nút Trang chủ */}
          <button
            onClick={() => router.push("/")}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <Home size={22} className="text-foreground" />
          </button>

          <h2 className="text-2xl font-bold text-foreground">Quản lý bài tập</h2>
        </div>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />

          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold">
                T
              </div>
              <div className="text-left">
                <p className="text-sm font-medium">Teacher</p>
                <p className="text-xs text-muted-foreground">Demo User</p>
              </div>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-border z-50">
                <button className="w-full text-left px-4 py-2 hover:bg-muted transition-colors">Hồ sơ</button>
                <button className="w-full text-left px-4 py-2 hover:bg-muted transition-colors border-t border-border">
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 py-4 flex items-center gap-4 bg-muted/30">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
          <input
            type="text"
            placeholder="Tìm kiếm bài tập..."
            value={searchQuery}
            onChange={handleSearchChange}
            disabled={isPending}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          onClick={handleAddClick}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-blue-600 transition-colors font-medium"
        >
          <Plus size={18} />
          Thêm bài tập
        </button>
      </div>
    </header>
  )
}
