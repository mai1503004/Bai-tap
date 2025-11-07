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

  // Xử lý chọn file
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

  // Xử lý hạn nộp
  const handleDeadlineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const deadline = e.target.value
    setFormData({ ...formData, deadline })
    setDeadlineError("")
  }

  // Submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Kiểm tra hạn nộp không nhỏ hơn hiện tại
    if (formData.deadline) {
      const selectedDateTime = new Date(formData.deadline)
      const now = new Date()
      if (selectedDateTime < now) {
        setDeadlineError("Hạn nộp phải lớn hơn hoặc bằng thời gian hiện tại")
        return
      }
    }

    // Cho phép file là null (không bắt buộc)
    const submissionData = {
      ...formData,
      file: selectedFile || null,
    }

    onAdd(submissionData)

    // Reset form sau khi thêm thành công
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
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-lg font-bold text-foreground">Thêm bài tập</h3>
          <div className="flex items-center gap-2">

            {/* Nút upload file PDF (không bắt buộc) */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-1 hover:bg-muted rounded-lg transition-colors"
              title="Tải file PDF (Không bắt buộc)"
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

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">

          {/* Tên bài tập */}
          <div>
            <label className="block text-sm font-medium mb-2">Tên bài tập</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
          </div>

          {/* Mô tả */}
          <div>
            <label className="block text-sm font-medium mb-2">Mô tả</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg"
              rows={3}
            />
          </div>

          {/* Hạn nộp */}
          <div>
            <label className="block text-sm font-medium mb-2">Hạn nộp</label>
            <input
              type="datetime-local"
              value={formData.deadline}
              onChange={handleDeadlineChange}
              className="w-full px-4 py-2 border rounded-lg"
              required
            />
            {deadlineError && (
              <div className="flex items-center gap-2 mt-2 text-sm text-red-600">
                <AlertCircle size={16} />
                {deadlineError}
              </div>
            )}
          </div>

          {/* Điểm tối đa */}
          <div>
            <label className="block text-sm font-medium mb-2">Điểm tối đa</label>
            <input
              type="number"
              value={formData.maxScore}
              onChange={(e) => setFormData({ ...formData, maxScore: Number.parseInt(e.target.value) })}
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>

          {/* File đã chọn */}
          {selectedFile && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm font-medium text-blue-900">File đính kèm (Không bắt buộc):</p>
              <p className="text-sm text-blue-800">{selectedFile.name}</p>
              <p className="text-xs text-blue-600">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          )}

          {fileError && (
            <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg p-2">{fileError}</p>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-100"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600"
            >
              Tạo
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
