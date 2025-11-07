"use client"

import type React from "react"
import { X, Upload, AlertCircle } from "lucide-react"
import { useRef, useState } from "react"

interface AddAssignmentModalProps {
  onClose: () => void
  onAdd: (assignment: any) => void
}

export default function AddAssignmentModal({ onClose, onAdd }: AddAssignmentModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    deadline: "",
    maxScore: 100,
  })

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [fileError, setFileError] = useState("")
  const [deadlineError, setDeadlineError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    setFileError("")

    if (file) {
      if (file.type !== "application/pdf") {
        setFileError("Chỉ chấp nhận file PDF")
        setSelectedFile(null)
        return
      }

      const maxSizeMB = 50
      if (file.size > maxSizeMB * 1024 * 1024) {
        setFileError(`File không được vượt quá ${maxSizeMB}MB`)
        setSelectedFile(null)
        return
      }

      setSelectedFile(file)
    }
  }

  const handleDeadlineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const deadline = e.target.value
    setFormData({ ...formData, deadline })
    setDeadlineError("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Không yêu cầu file PDF nữa
    // if (!selectedFile) { ... } → được xoá

    if (formData.deadline) {
      const selectedDateTime = new Date(formData.deadline)
      const now = new Date()
      if (selectedDateTime < now) {
        setDeadlineError("Hạn nộp phải lớn hơn hoặc bằng thời gian hiện tại")
        return
      }
    }

    const submissionData = {
      ...formData,
      file: selectedFile || null, // Cho phép null
    }

    onAdd(submissionData)

    setFormData({
      name: "",
      description: "",
      deadline: "",
      maxScore: 100,
    })
    setSelectedFile(null)
    setFileError("")
    setDeadlineError("")
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-lg font-bold text-foreground">Thêm bài tập</h3>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-1 hover:bg-muted rounded-lg transition-colors"
              title="Tải file PDF (không bắt buộc)"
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

            <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Form giữ nguyên */}
        {/* ... */}
      </div>
    </div>
  )
}
