"use client"

import { useRouter, useParams, useSearchParams } from "next/navigation"
import Link from "next/link"
import { useAssignments } from "@/app/context/assignments-context"
import { ArrowLeft, BarChart3, FileText, Users, PenTool, Download } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function AssignmentDetailPage() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  const { getAssignments } = useAssignments()

  const activeTab = searchParams.get("tab") || "info"

  const assignment = getAssignments(Number.parseInt(params.id as string))

  if (!assignment) {
    return (
      <div className="text-center py-12">
        <p className="text-foreground">Không tìm thấy bài tập</p>
      </div>
    )
  }

  const chartData = [
    { name: "Đã nộp", value: assignment.submitted },
    { name: "Chưa nộp", value: assignment.total - assignment.submitted },
  ]

  const handleBulkDownload = () => {
    if (assignment.submissions.length === 0) {
      alert("Không có bài nộp nào để tải")
      return
    }

    assignment.submissions.forEach((submission) => {
      const link = document.createElement("a")
      link.href = submission.fileUrl || "#"
      link.download = submission.fileName
      setTimeout(() => link.click(), 100)
    })
  }

  const handleViewSubmission = (submissionId: number) => {
  router.push(`/assignments/${assignment.id}/grade/${submissionId}`)
}
  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-foreground hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Quay lại
      </button>

      <div className="bg-card rounded-lg shadow-sm border border-border overflow-hidden">
        <div className="p-6 border-b border-border">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">{assignment.name}</h1>
              <p className="text-muted-foreground">Hạn nộp: {assignment.deadline}</p>
            </div>
            <button
              onClick={() => router.push(`/assignments/${assignment.id}/edit`)}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
            >
              Sửa
            </button>
          </div>
        </div>

        <div className="flex border-b border-border overflow-x-auto">
          <Link
            href={`/assignments/${params.id}?tab=info`}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors whitespace-nowrap ${
              activeTab === "info"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <FileText size={18} />
            Thông tin
          </Link>
          <Link
            href={`/assignments/${params.id}?tab=submissions`}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors whitespace-nowrap ${
              activeTab === "submissions"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Users size={18} />
            Bài nộp ({assignment.submissions.length})
          </Link>
          <Link
            href={`/assignments/${params.id}?tab=grading`}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors whitespace-nowrap ${
              activeTab === "grading"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <PenTool size={18} />
            Chấm điểm
          </Link>
          <Link
            href={`/assignments/${params.id}?tab=statistics`}
            className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors whitespace-nowrap ${
              activeTab === "statistics"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <BarChart3 size={18} />
            Thống kê
          </Link>
        </div>

        <div className="p-6">
          {activeTab === "info" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">Mô tả</h3>
                <p className="text-foreground">{assignment.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Điểm tối đa</h3>
                  <p className="text-foreground font-semibold">{assignment.maxScore}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground mb-1">Trạng thái</h3>
                  <p className="text-foreground font-semibold capitalize">{assignment.status}</p>
                </div>
              </div>
              {assignment.filePdfUrl && (
                <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText size={20} className="text-blue-600" />
                      <div>
                        <h3 className="text-sm font-medium text-foreground">File bài tập</h3>
                        <p className="text-xs text-muted-foreground">{assignment.filePdfName}</p>
                      </div>
                    </div>
                    <a
                      href={assignment.filePdfUrl}
                      download={assignment.filePdfName}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      <Download size={16} />
                      Tải xuống
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "submissions" && (
            <div className="space-y-4">
              {assignment.submissions.length > 0 && (
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-medium text-foreground">Danh sách bài nộp</h3>
                  <button
                    onClick={handleBulkDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                  >
                    <Download size={16} />
                    Tải hàng loạt
                  </button>
                </div>
              )}

              {assignment.submissions.length === 0 ? (
                <p className="text-muted-foreground">Chưa có bài nộp nào</p>
              ) : (
                <div className="space-y-3">
                  {assignment.submissions.map((submission) => (
                    <div
                      key={submission.id}
                      onClick={() => handleViewSubmission(submission.id)}
                      className="flex justify-between items-center p-3 bg-muted rounded-lg hover:bg-muted/80 cursor-pointer transition-all hover:shadow-md border border-border"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-foreground hover:text-primary transition-colors">
                          {submission.name}
                        </p>
                        <p className="text-sm text-muted-foreground">{submission.studentId}</p>
                      </div>
                      <span className="text-sm font-medium text-green-600">Đã nộp</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "grading" && (
            <div className="space-y-3">
              {assignment.submissions.length === 0 ? (
                <p className="text-muted-foreground">Chưa có bài nộp nào</p>
              ) : (
                assignment.submissions.map((submission) => (
                  <div
                    key={submission.id}
                    className="flex justify-between items-center p-4 bg-muted rounded-lg hover:bg-muted/80 transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{submission.name}</p>
                      <p className="text-sm text-muted-foreground">{submission.studentId}</p>
                      <p className="text-xs text-muted-foreground mt-1">Nộp: {submission.submittedAt}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      {submission.status === "graded" && (
                        <div className="text-right">
                          <p className="text-sm font-medium text-foreground">
                            {submission.score}/{assignment.maxScore}
                          </p>
                          <p className="text-xs text-muted-foreground">Đã chấm</p>
                        </div>
                      )}
                      <button
                        onClick={() => router.push(`/assignments/submiss/down`)}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                      >
                        {submission.status === "graded" ? "Sửa" : "Chấm"}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "statistics" && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Đã nộp</p>
                  <p className="text-2xl font-bold text-foreground">
                    {assignment.submitted}/{assignment.total}
                  </p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Điểm trung bình</p>
                  <p className="text-2xl font-bold text-foreground">{assignment.averageScore}</p>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">Nộp muộn</p>
                  <p className="text-2xl font-bold text-foreground">{assignment.lateSubmissions}</p>
                </div>
              </div>

              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "var(--color-card)",
                        border: "1px solid var(--color-border)",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="value" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
