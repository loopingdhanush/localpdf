import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"

function SplitPDF() {

  const [file, setFile] = useState(null)
  const [message, setMessage] = useState("")

  const selectFile = async () => {

    const files = await window.electronAPI.selectPDFs()

    if (files && files.length > 0) {
      setFile(files[0])
      setMessage("")
    }

  }

  const splitFile = async () => {

    if (!file) {
      setMessage("Select a PDF first")
      return
    }

    const outputDir = await window.electronAPI.splitPDF(file)

    if (outputDir) {
      setMessage(`Pages saved to: ${outputDir}`)
    }

  }

  return (
    <div className="">

      <Card>

        <CardHeader>
          <CardTitle>Split PDF</CardTitle>
          <CardDescription>
            Extract each page of a PDF into separate files
          </CardDescription>
        </CardHeader>

        <CardContent
          className={cn(
            "space-y-5",
            !file && ""
          )}
        >

          <Button variant="secondary" onClick={selectFile}>
            Select PDF
          </Button>

          {file && (
            <p className="text-sm text-muted-foreground break-all">
              {file.split("/").pop()}
            </p>
          )}

          {file && (
            <Button onClick={splitFile}>
              Split PDF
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

export default SplitPDF