"use client"

import { FileText, Clock, Lock, CheckCircle } from "lucide-react"

interface StatsCardsProps {
  assignments: any[]
}

export default function StatsCards({ assignments }: StatsCardsProps) {
  const stats = [
    {
      label: "Tổng bài tập",
      value: assignments.length,
      icon: FileText,
      color: "bg-blue-50",
      iconColor: "text-blue-500",
    },
    {
      label: "Đang mở",
      value: assignments.filter((a) => a.status === "open").length,
      icon: Clock,
      color: "bg-blue-50",
      iconColor: "text-blue-500",
    },
    {
      label: "Đã đóng",
      value: assignments.filter((a) => a.status === "closed").length,
      icon: Lock,
      color: "bg-pink-50",
      iconColor: "text-pink-500",
    },
    {
      label: "Đã chấm xong",
      value: 0,
      icon: CheckCircle,
      color: "bg-green-50",
      iconColor: "text-green-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat, index) => (
        <div key={index} className={`${stat.color} rounded-lg p-6 border border-border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-foreground">{stat.value}</p>
            </div>
            <stat.icon className={`${stat.iconColor}`} size={32} />
          </div>
        </div>
      ))}
    </div>
  )
}
