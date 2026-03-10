import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"

import { GripVertical, Trash } from "lucide-react"

function FileItem({ id, file, index, removeFile }) {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 p-3 border rounded-md bg-white"
    >

      {/* Drag Handle */}
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab text-gray-400"
      >
        <GripVertical size={18} />
      </div>

      {/* File Name */}
      <div className="flex-1 text-sm truncate">
        {file.split("/").pop()}
      </div>

      {/* Delete */}
      <button
        onClick={() => removeFile(index)}
        className="text-red-500 hover:text-red-600"
      >
        <Trash size={16} />
      </button>

    </div>
  )
}

export default FileItem