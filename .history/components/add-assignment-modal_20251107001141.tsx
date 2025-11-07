"use client"

import { X, Upload, AlertCircle } from "lucide-react"
import { useRef, useState } from "react"

export default function AddAssignmentModal({ onClose, onAdd }: any) {
  const [formData, setFormData] = useState({ name: "", description: "", deadline: "", maxScore: 100 })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [deadlineError, setDeadlineError] = useState("")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== "application/pdf") return alert("File phải là PDF")
    if (file.size > 50 * 1024 * 1024) return alert("File không được vượt quá 50MB")
    setSelectedFile(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.deadline) {
      const d = new Date(formData.deadline)
      if (d < new Date()) return setDeadlineError("Hạn nộp phải sau thời điểm hiện tại")
    }

    onAdd({
      ...formData,
      filePdfUrl: selectedFile ? URL.createObjectURL(selectedFile) : null,
      filePdfName: selectedFile ? selectedFile.name : null,
    })

    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold">Thêm bài tập</h3>
          <div className="flex gap-2">
            <Upload size={20} onClick={() => fileInputRef.current?.click()} className="cursor-pointer text-primary" />
            <input ref={fileInputRef} type="file" accept="application/pdf" onChange={handleFileSelect} className="hidden" />
            <X size={20} className="cursor-pointer" onClick={onClose} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input className="input w-full" placeholder="Tên bài tập" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
          <textarea className="input w-full" placeholder="Mô tả" rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
          <input className="input w-full" type="datetime-local" value={formData.deadline} onChange={(e) => { setFormData({ ...formData, deadline: e.target.value }); setDeadlineError(""); }} />

          {deadlineError && (
            <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-2">
              <AlertCircle size={16} /> {deadlineError}
            </div>
          )}

          <button className="btn-primary w-full">Tạo</button>
        </form>
      </div>
    </div>
  )
}
