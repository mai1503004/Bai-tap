"use client"

import type React from "react"

import { useRouter, useParams } from "next/navigation"
import { useState } from "react"
import { useAssignments } from "@/app/context/assignments-context"
import { ArrowLeft } from "lucide-react"

export default function EditAssignmentPage() {
  const router = useRouter()
  const params = useParams()
  const { getAssignment, updateAssignment } = useAssignments()

  const assignment = getAssignment(Number.parseInt(params.id as string))
  const [formData, setFormData] = useState({
    name: assignment?.name || "",
    description: assignment?.description || "",
    deadline: assignment?.deadline || "",
    maxScore: assignment?.maxScore || 100,
  })

  if (!assignment) {
    return (
      <div className="text-center py-12">
        <p className="text-foreground">Không tìm thấy bài tập</p>
      </div>
    )
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "maxScore" ? Number.parseInt(value) : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateAssignment(assignment.id, formData)
    router.push(`/assignments/${assignment.id}`)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-foreground hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Quay lại
      </button>

      <div className="bg-card rounded-lg shadow-sm p-6 border border-border">
        <h1 className="text-2xl font-bold text-foreground mb-6">Sửa bài tập</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Tên bài tập</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              placeholder="Nhập tên bài tập"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Mô tả</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              placeholder="Nhập mô tả bài tập"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Hạn nộp</label>
              <input
                type="datetime-local"
                name="deadline"
                value={formData.deadline}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Điểm tối đa</label>
              <input
                type="number"
                name="maxScore"
                value={formData.maxScore}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors font-medium"
            >
              Lưu thay đổi
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 bg-muted text-foreground py-2 rounded-lg hover:bg-muted/80 transition-colors font-medium"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
