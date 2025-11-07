"use client"

import { Eye, Edit2, Trash2 } from "lucide-react"

interface AssignmentsTableProps {
  assignments: any[]
  onView: (assignment: any) => void
  onEdit: (assignment: any) => void
  onDelete: (assignment: any) => void
}

export default function AssignmentsTable({ assignments, onView, onEdit, onDelete }: AssignmentsTableProps) {
  const getStatusBadge = (status: string) => {
    if (status === "open") {
      return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">Đang mở</span>
    }
    return <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm font-medium">Đã đóng</span>
  }

  return (
    <div className="bg-white rounded-lg border border-border shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Tên bài tập</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Hạn nộp</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Nộp / Tổng</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Trạng thái</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((assignment, index) => (
              <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 text-sm text-foreground font-medium">{assignment.name}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{assignment.deadline}</td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {assignment.submitted}/{assignment.total}
                </td>
                <td className="px-6 py-4 text-sm">{getStatusBadge(assignment.status)}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onView(assignment)}
                      className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
                      title="Xem"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => onEdit(assignment)}
                      className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
                      title="Chỉnh sửa"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(assignment)}
                      className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                      title="Xóa"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
