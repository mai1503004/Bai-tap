"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface Submission {
  id: number
  name: string
  studentId: string
  status: "submitted" | "graded"
  submittedAt: string
  fileName: string
  fileUrl: string
  score?: number
  comments?: string
}

interface Assignment {
  id: number
  name: string
  deadline: string
  submitted: number
  total: number
  status: "open" | "closed" | "graded"
  description: string
  maxScore: number
  submissions: Submission[]
  averageScore: number
  lateSubmissions: number
  filePdfUrl?: string
  filePdfName?: string
}

interface AssignmentsContextType {
  assignments: Assignment[]
  addAssignment: (assignment: Omit<Assignment, "id">) => void
  updateAssignment: (id: number, assignment: Partial<Assignment>) => void
  deleteAssignment: (id: number) => void
  getAssignment: (id: number) => Assignment | undefined
  getAssignments: (id: number) => Assignment | undefined
  gradeSubmission: (assignmentId: number, submissionId: number, score: number, comments: string) => void
}

const AssignmentsContext = createContext<AssignmentsContextType | undefined>(undefined)

export function AssignmentsProvider({ children }: { children: ReactNode }) {
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: 1,
      name: "HTML cơ bản",
      deadline: "23:59:00 15/11/2025",
      submitted: 8,
      total: 10,
      status: "open",
      description: "Tạo một trang web HTML cơ bản",
      maxScore: 100,
      submissions: [
        {
          id: 1,
          name: "Nguyễn Văn A",
          studentId: "201201",
          status: "submitted",
          submittedAt: "14/11/2025 10:30",
          fileName: "index.html",
          fileUrl: "#",
        },
        {
          id: 2,
          name: "Trần Thị B",
          studentId: "201202",
          status: "graded",
          submittedAt: "14/11/2025 11:15",
          fileName: "website.html",
          fileUrl: "#",
          score: 95,
          comments: "Rất tốt!",
        },
      ],
      averageScore: 85,
      lateSubmissions: 0,
    },
    {
      id: 2,
      name: "CSS Flexbox",
      deadline: "23:59:00 10/11/2025",
      submitted: 10,
      total: 10,
      status: "closed",
      description: "Làm quen với CSS Flexbox",
      maxScore: 100,
      submissions: [
        {
          id: 1,
          name: "Nguyễn Văn A",
          studentId: "201201",
          status: "graded",
          submittedAt: "10/11/2025 09:00",
          fileName: "flexbox.css",
          fileUrl: "#",
          score: 88,
          comments: "Tốt",
        },
      ],
      averageScore: 88,
      lateSubmissions: 0,
    },
    {
      id: 3,
      name: "JavaScript cơ bản",
      deadline: "23:59:00 20/11/2025",
      submitted: 5,
      total: 10,
      status: "open",
      description: "Học các khái niệm cơ bản về JavaScript",
      maxScore: 100,
      submissions: [],
      averageScore: 0,
      lateSubmissions: 0,
    },
  ])

  const addAssignment = (newAssignment: Omit<Assignment, "id">) => {
    const id = Math.max(...assignments.map((a) => a.id), 0) + 1
    setAssignments([...assignments, { ...newAssignment, id }])
  }

  const updateAssignment = (id: number, updatedData: Partial<Assignment>) => {
    setAssignments(assignments.map((a) => (a.id === id ? { ...a, ...updatedData } : a)))
  }

  const deleteAssignment = (id: number) => {
    setAssignments(assignments.filter((a) => a.id !== id))
  }

  const getAssignment = (id: number) => {
    return assignments.find((a) => a.id === id)
  }

  const getAssignments = (id: number) => {
    return assignments.find((a) => a.id === id)
  }

  const gradeSubmission = (assignmentId: number, submissionId: number, score: number, comments: string) => {
    setAssignments(
      assignments.map((assignment) => {
        if (assignment.id === assignmentId) {
          return {
            ...assignment,
            submissions: assignment.submissions.map((submission) => {
              if (submission.id === submissionId) {
                return { ...submission, status: "graded", score, comments }
              }
              return submission
            }),
          }
        }
        return assignment
      }),
    )
  }

  return (
    <AssignmentsContext.Provider
      value={{
        assignments,
        addAssignment,
        updateAssignment,
        deleteAssignment,
        getAssignment,
        getAssignments,
        gradeSubmission,
      }}
    >
      {children}
    </AssignmentsContext.Provider>
  )
}

export function useAssignments() {
  const context = useContext(AssignmentsContext)
  if (!context) {
    throw new Error("useAssignments must be used within AssignmentsProvider")
  }
  return context
}
