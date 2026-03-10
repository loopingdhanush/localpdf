import { useState } from "react"
import FileList from "../components/FileList"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

function MergePDF() {

  const [files, setFiles] = useState([])
  const [message, setMessage] = useState("")

  const handleClick = async () => {

    const selectedFiles = await window.electronAPI.selectPDFs()

    if (selectedFiles && selectedFiles.length > 0) {
      setFiles(prev => [...prev, ...selectedFiles])
    }

  }

  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index))
  }

  const mergeFiles = async () => {

    if (files.length === 0) {
      setMessage("Add files first")
      return
    }

    const output = await window.electronAPI.mergePDF(files)

    if (output) {
      setMessage("Merged PDF saved at: " + output)
    }

  }

  return (
    <div className="space-y-6">

      <Card>

        <CardHeader>
          <CardTitle>Merge PDF</CardTitle>
          <CardDescription>
            Combine multiple PDF files into a single document
          </CardDescription>
        </CardHeader>

        <CardContent className={files.length === 0 ? "" : "space-y-5"}>

          <Button variant="secondary" onClick={handleClick}>
            Select PDF Files
          </Button>

          <FileList
            files={files}
            setFiles={setFiles}
            removeFile={removeFile}
          />

          {files.length!=0 && (
          <Button onClick={mergeFiles}>
            Merge PDFs
          </Button>
          )}

          {message  && (
            <p className="text-sm text-muted-foreground">
              {message}
            </p>
          )}

        </CardContent>

      </Card>

    </div>
  )
}

export default MergePDF