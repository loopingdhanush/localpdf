import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card"

import FileList from "../components/FileList"
import { cn } from "@/lib/utils"

function ImageToPDF() {

  const [images, setImages] = useState([])
  const [message, setMessage] = useState("")

  const selectImages = async () => {

    const files = await window.electronAPI.selectPDFs()

    if (files && files.length > 0) {
      setImages(prev => [...prev, ...files])
      setMessage("")
    }

  }

  const removeFile = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const convert = async () => {

    if (images.length === 0) {
      setMessage("Select images first")
      return
    }

    const output = await window.electronAPI.imageToPDF(images)

    if (output) {
      setMessage(`PDF saved at: ${output}`)
    }

  }

  return (
    <div className="">

      <Card>

        <CardHeader>
          <CardTitle>Image to PDF</CardTitle>
          <CardDescription>
            Convert multiple images into a single PDF document
          </CardDescription>
        </CardHeader>

        <CardContent
          className={cn(
            "space-y-5",
            images.length === 0 && ""
          )}
        >

          <Button variant="secondary" onClick={selectImages}>
            Select Images
          </Button>

          {images.length > 0 && (
            <FileList
              files={images}
              setFiles={setImages}
              removeFile={removeFile}
            />
          )}

          {images.length > 0 && (
            <Button onClick={convert}>
              Convert to PDF
            </Button>
          )}

          {message && (
            <p className="text-sm text-green-600">
              {message}
            </p>
          )}

        </CardContent>

      </Card>

    </div>
  )
}

export default ImageToPDF