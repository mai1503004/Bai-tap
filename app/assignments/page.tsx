"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useSearchParams } from "next/navigation"
import StatsCards from "@/components/stats-cards"
import AssignmentsTable from "@/components/assignments-table"
import DeleteConfirmationModal from "@/components/delete-confirmation-modal"
import { useAssignments } from "@/app/context/assignments-context"

export default function AssignmentsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { assignments, deleteAssignment } = useAssignments()
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; assignment: any | null }>({
    isOpen: false,
    assignment: null,
  })
  const searchQuery = searchParams.get("search") || ""

  const filteredAssignments =
    searchQuery.trim() === ""
      ? assignments
      : assignments.filter((assignment) => assignment.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleViewAssignment = (assignment: any) => {
    router.push(`/assignments/${assignment.id}`)
  }

  const handleEditAssignment = (assignment: any) => {
    router.push(`/assignments/${assignment.id}/edit`)
  }

  const handleDeleteClick = (assignment: any) => {
    setDeleteModal({ isOpen: true, assignment })
  }

  const handleConfirmDelete = () => {
    if (deleteModal.assignment) {
      deleteAssignment(deleteModal.assignment.id)
      setDeleteModal({ isOpen: false, assignment: null })
    }
  }

  const handleCancelDelete = () => {
    setDeleteModal({ isOpen: false, assignment: null })
  }

  return (
    <>
      <StatsCards assignments={filteredAssignments} />
      <AssignmentsTable
        assignments={filteredAssignments}
        onView={handleViewAssignment}
        onEdit={handleEditAssignment}
        onDelete={handleDeleteClick}
      />

      <DeleteConfirmationModal
        isOpen={deleteModal.isOpen}
        assignmentName={deleteModal.assignment?.name || ""}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  )
}
