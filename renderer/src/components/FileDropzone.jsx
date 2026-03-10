import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

function FileDropzone({ onFilesAdded }) {

  const handleClick = async () => {

    const files = await window.electronAPI.selectPDFs()

    if (files && files.length > 0) {
      onFilesAdded(files)
    }

  }

  return (
    <Card className="mb-6">

      <CardContent className="flex flex-col items-center gap-4 p-10">

        <p className="text-gray-500">
          Select PDF files to merge
        </p>

        <Button onClick={handleClick}>
          Browse Files
        </Button>

      </CardContent>

    </Card>
  )
}

export default FileDropzone