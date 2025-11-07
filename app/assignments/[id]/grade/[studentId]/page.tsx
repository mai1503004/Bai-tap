"use client"

import type React from "react"

import { useRouter, useParams } from "next/navigation"
import { useState, useEffect } from "react"
import { useAssignments } from "@/app/context/assignments-context"
import { X, Download } from "lucide-react"

export default function GradingPage() {
  const router = useRouter()
  const params = useParams()
  const { getAssignment, gradeSubmission } = useAssignments()
  const [score, setScore] = useState<number | "">("")
  const [comments, setComments] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isOpen, setIsOpen] = useState(true)

  const assignment = getAssignment(Number.parseInt(params.id as string))
  const submission = assignment?.submissions.find((s) => s.id === Number.parseInt(params.studentId as string))

  useEffect(() => {
    if (submission?.status === "graded") {
      setScore(submission.score || "")
      setComments(submission.comments || "")
    }
  }, [submission])

  if (!assignment || !submission) {
    return (
      <div className="text-center py-12">
        <p className="text-foreground text-sm">Không tìm thấy bài nộp</p>
      </div>
    )
  }

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = submission.fileUrl || "#"
    link.download = submission.fileName
    link.click()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (score === "" || Number(score) < 0 || Number(score) > assignment.maxScore) {
      alert(`Vui lòng nhập điểm từ 0 đến ${assignment.maxScore}`)
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 500))

    gradeSubmission(assignment.id, submission.id, Number(score), comments)
    setIsSubmitting(false)

    setIsOpen(false)
    router.push(`/assignments/${assignment.id}?tab=grading`)
  }

  const handleClose = () => {
    setIsOpen(false)
    router.back()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-lg w-full max-w-2xl max-h-screen overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center px-5 py-3 border-b border-border bg-card flex-shrink-0">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-foreground truncate">{assignment.name}</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Chấm điểm bài tập</p>
          </div>
          <button
            onClick={handleClose}
            className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 ml-2"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content - scrollable if needed */}
        <div className="overflow-y-auto flex-1">
          <div className="p-4 space-y-3">
            {/* Student Info */}
            <div className="bg-muted p-3 rounded-md">
              <h3 className="font-medium text-foreground text-sm mb-2">Thông tin học sinh</h3>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tên:</span>
                  <span className="font-medium text-foreground">{submission.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">MSSV:</span>
                  <span className="font-medium text-foreground">{submission.studentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Nộp lúc:</span>
                  <span className="font-medium text-foreground">{submission.submittedAt}</span>
                </div>
              </div>
            </div>

            {/* File Download */}
            <div className="bg-muted p-3 rounded-md">
              <h3 className="font-medium text-foreground text-sm mb-2">Bài nộp</h3>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-3 py-1.5 bg-primary text-white rounded text-xs hover:bg-primary/90 transition-colors font-medium"
              >
                <Download size={14} />
                Tải {submission.fileName}
              </button>
            </div>

            {/* Grading Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Điểm ({assignment.maxScore} điểm tối đa)
                </label>
                <input
                  type="number"
                  min="0"
                  max={assignment.maxScore}
                  step="0.5"
                  value={score}
                  onChange={(e) => setScore(e.target.value === "" ? "" : Number(e.target.value))}
                  placeholder="Nhập điểm"
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">Nhận xét</label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Nhập nhận xét cho học sinh..."
                  rows={3}
                  className="w-full px-3 py-1.5 border border-border rounded text-sm bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              {/* Footer */}
              <div className="flex gap-2 pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 px-3 py-1.5 border border-border rounded text-foreground hover:bg-muted transition-colors font-medium text-sm"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-primary text-white px-3 py-1.5 rounded hover:bg-primary/90 transition-colors font-medium text-sm disabled:opacity-50"
                >
                  {isSubmitting ? "Đang lưu..." : "Lưu điểm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
