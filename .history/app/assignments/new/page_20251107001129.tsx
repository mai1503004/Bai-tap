"use client"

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
    setMinDateTime(now.toISOString().slice(0, 16))
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (file) {
      if (file.type !== "application/pdf") {
        setError("Chỉ chấp nhận file PDF")
        setSelectedFile(null)
        return
      }
      if (file.size > 50 * 1024 * 1024) {
        setError("File không được vượt quá 50MB")
        setSelectedFile(null)
        return
      }
      setSelectedFile(file)
      setError("")
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: name === "maxScore" ? Number(value) : value }))
    if (error) setError("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.name.trim()) return setError("Vui lòng nhập tên bài tập")
    if (!formData.deadline) return setError("Vui lòng chọn hạn nộp")

    const deadlineDate = new Date(formData.deadline)
    if (deadlineDate < new Date()) return setError("Hạn nộp phải sau thời điểm hiện tại")
    if (formData.maxScore <= 0) return setError("Điểm tối đa phải > 0")

    setIsSubmitting(true)

    try {
      const fileUrl = selectedFile ? URL.createObjectURL(selectedFile) : null
      const fileName = selectedFile ? selectedFile.name : null

      addAssignment({
        ...formData,
        filePdfUrl: fileUrl,
        filePdfName: fileName,
        submitted: 0,
        total: 10,
        status: "open",
        submissions: [],
        averageScore: 0,
        lateSubmissions: 0,
      })

      router.push("/assignments")
    } catch {
      setError("Có lỗi xảy ra khi thêm bài tập")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => router.back()} className="flex items-center gap-2 text-foreground hover:text-primary mb-6">
        <ArrowLeft size={20} /> Quay lại
      </button>

      <div className="bg-card rounded-lg shadow-sm p-6 border border-border">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Thêm bài tập mới</h1>
          <button onClick={() => fileInputRef.current?.click()} className="p-2 hover:bg-muted rounded-lg" title="Upload file PDF">
            <Upload size={20} className="text-primary" />
          </button>
          <input ref={fileInputRef} type="file" accept="application/pdf" onChange={handleFileSelect} className="hidden" />
        </div>

        {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Tên bài tập" className="w-full input" />
          <textarea name="description" value={formData.description} onChange={handleChange} rows={4} placeholder="Mô tả" className="w-full input" />
          <input type="datetime-local" name="deadline" value={formData.deadline} onChange={handleChange} min={minDateTime} className="w-full input" />
          <input type="number" name="maxScore" value={formData.maxScore} onChange={handleChange} className="w-full input" />

          <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
            {isSubmitting ? "Đang thêm..." : "Thêm bài tập"}
          </button>
        </form>
      </div>
    </div>
  )
}
