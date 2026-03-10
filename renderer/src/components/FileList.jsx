import {
  DndContext,
  closestCenter
} from "@dnd-kit/core"

import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove
} from "@dnd-kit/sortable"

import FileItem from "./FileItem"

function FileList({ files, setFiles, removeFile }) {

  const handleDragEnd = (event) => {

    const { active, over } = event

    if (!over || active.id === over.id) return

    const oldIndex = files.indexOf(active.id)
    const newIndex = files.indexOf(over.id)

    setFiles(arrayMove(files, oldIndex, newIndex))
  }

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      
    >

      <SortableContext
        items={files}
        strategy={verticalListSortingStrategy}
        
      >

        {files.map((file, index) => (
          <FileItem
            key={file}
            id={file}
            file={file}
            index={index}
            removeFile={removeFile}
          />
        ))}

      </SortableContext>

    </DndContext>
  )
}

export default FileList