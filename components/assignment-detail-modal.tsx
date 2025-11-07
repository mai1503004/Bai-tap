import type React from "react"
import type { Assignment } from "@/app/context/assignments-context"
import { Download } from "lucide-react"

interface AssignmentDetailModalProps {
  assignment: Assignment
}

const AssignmentDetailModal: React.FC<AssignmentDetailModalProps> = ({ assignment }) => {
  return (
    <div>
      {assignment.filePdfUrl && assignment.filePdfName && (
        <div>
          <p className="text-sm text-muted-foreground mb-2">File đã tải lên</p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">{assignment.filePdfName}</p>
            </div>
            <a
              href={assignment.filePdfUrl}
              download={assignment.filePdfName}
              className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
              title="Tải xuống file"
            >
              <Download size={18} className="text-blue-600" />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default AssignmentDetailModal
