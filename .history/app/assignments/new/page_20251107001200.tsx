"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { useState, useRef, useEffect } from "react"
import { useAssignments } from "@/app/context/assignments-context"
import { ArrowLeft, Upload } from "lucide-react"

export default function NewAssignmentPage() {
  const router = useRouter()
  const { addAssignment } = useAssignments()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [minDateTime, setMinDateTime] = useState("")

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    deadline: "",
    maxScore: 100,
  })

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const now = new Date()
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset())
    const minDate = now.toISOString().slice(0, 16)
    setMinDateTime(minDate)
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (file) {
      if (file.type !== "application/pdf") {
        setError("Chỉ chấp nhận file PDF")
        setSelectedFile(null)
        return
      }

      const maxSizeMB = 50
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`File không được vượt quá ${maxSizeMB}MB`)
        setSelectedFile(null)
        return
      }

      setSelectedFile(file)
      setError("")
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target

    if (name === "deadline") {
      // For datetime-local, the format is YYYY-MM-DDTHH:mm
      // Validate that year part (first 4 chars) are digits
      if (value && !/^\d{4}-/.test(value) && value.length > 4) {
        return // Don't allow more than 4 digits for year
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: name === "maxScore" ? Number.parseInt(value) || 0 : value,
    }))
    if (error) setError("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.name.trim()) {
      setError("Vui lòng nhập tên bài tập")
      return
    }

    if (!formData.deadline) {
      setError("Vui lòng chọn hạn nộp")
      return
    }

    const deadlineDate = new Date(formData.deadline)
    const now = new Date()
    if (deadlineDate < now) {
      setError("Hạn nộp phải bằng hoặc sau thời gian hiện tại")
      return
    }

    if (formData.maxScore <= 0) {
      setError("Điểm tối đa phải lớn hơn 0")
      return
    }

    if (!selectedFile) {
      setError("Vui lòng chọn file PDF.")
      return
    }

    setIsSubmitting(true)

    try {
      const fileUrl = URL.createObjectURL(selectedFile)

      addAssignment({
        ...formData,
        filePdfUrl: fileUrl,
        filePdfName: selectedFile.name,
        submitted: 0,
        total: 10,
        status: "open",
        submissions: [],
        averageScore: 0,
        lateSubmissions: 0,
      })
      router.push("/assignments")
    } catch (err) {
      setError("Có lỗi xảy ra khi thêm bài tập")
      setIsSubmitting(false)
    }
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
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">Thêm bài tập mới</h1>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            title="Upload file PDF"
          >
            <Upload size={20} className="text-primary" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}

        {selectedFile && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm font-medium text-blue-900">File đã chọn:</p>
            <p className="text-sm text-blue-800">{selectedFile.name}</p>
            <p className="text-xs text-blue-600">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Tên bài tập</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isSubmitting}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground disabled:opacity-50"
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
              disabled={isSubmitting}
              className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground disabled:opacity-50"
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
                min={minDateTime}
                required
                disabled={isSubmitting}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Điểm tối đa</label>
              <input
                type="number"
                name="maxScore"
                value={formData.maxScore}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground disabled:opacity-50"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Đang thêm..." : "Thêm bài tập"}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              disabled={isSubmitting}
              className="flex-1 bg-muted text-foreground py-2 rounded-lg hover:bg-muted/80 transition-colors font-medium disabled:opacity-50"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
