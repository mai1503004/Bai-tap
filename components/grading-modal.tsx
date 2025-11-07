"use client"

import { useState } from "react"
import { X, Download } from "lucide-react"

interface GradingModalProps {
  isOpen: boolean
  submission: {
    id: number
    name: string
    studentId: string
    submittedAt: string
    fileName: string
    fileUrl: string
    score?: number
    comments?: string
  } | null
  maxScore: number
  onClose: () => void
  onSave: (score: number, comments: string) => void
}

export function GradingModal({ isOpen, submission, maxScore, onClose, onSave }: GradingModalProps) {
  const [score, setScore] = useState(submission?.score?.toString() || "")
  const [comments, setComments] = useState(submission?.comments || "")
  const [isSaving, setIsSaving] = useState(false)

  if (!isOpen || !submission) return null

  const handleSave = async () => {
    if (!score) {
      alert("Vui lòng nhập điểm")
      return
    }

    const scoreNum = Number.parseFloat(score)
    if (scoreNum < 0 || scoreNum > maxScore) {
      alert(`Điểm phải từ 0 đến ${maxScore}`)
      return
    }

    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    onSave(scoreNum, comments)
    setIsSaving(false)
    onClose()
  }

  const handleDownload = () => {
    // Simulate file download
    const link = document.createElement("a")
    link.href = submission.fileUrl || "#"
    link.download = submission.fileName
    link.click()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-card rounded-lg shadow-lg max-w-md w-full mx-4">
        <div className="flex justify-between items-center p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Chấm điểm bài tập</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Học sinh</p>
            <p className="font-medium text-foreground">{submission.name}</p>
            <p className="text-sm text-muted-foreground">{submission.studentId}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-1">Thời gian nộp</p>
            <p className="text-foreground">{submission.submittedAt}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground mb-2">File nộp</p>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <Download size={18} />
              {submission.fileName}
            </button>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Điểm ({maxScore} điểm tối đa)</label>
            <input
              type="number"
              min="0"
              max={maxScore}
              step="0.5"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Nhập điểm"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-foreground block mb-2">Nhận xét</label>
            <textarea
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={3}
              placeholder="Nhập nhận xét cho học sinh"
            />
          </div>
        </div>

        <div className="flex gap-3 p-6 border-t border-border">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {isSaving ? "Đang lưu..." : "Lưu"}
          </button>
        </div>
      </div>
    </div>
  )
}
