import { Card, CardContent } from "@/components/ui/card"
import { useNavigate } from "react-router-dom"

import mergeIcon from "@/assets/merge_logo.png"
import splitIcon from "@/assets/split_logo.png"
import ImagePdfIcon from "@/assets/imagePdf_logo.png"

function Home() {

  const navigate = useNavigate()

  const tools = [
    {
      name: "Merge PDF",
      path: "/merge",
      icon: mergeIcon
    },
    {
      name: "Split PDF",
      path: "/split",
      icon: splitIcon
    },
    {
      name: "Image To PDF",
      path: "/image-to-pdf",
      icon: ImagePdfIcon
    },
  ]

  return (
    <div>

      <div className="mb-8">

        <h1 className="text-3xl font-bold tracking-tight">
            LocalPDF Tools
        </h1>

        <p className="text-gray-600 mt-3 max-w-2xl leading-relaxed text-sm">
            A simple offline PDF toolkit to merge, split and convert images to PDF directly on your computer.
            Your files never leave your device, ensuring fast and private document processing.
        </p>

      </div>

      <div className="flex gap-6">

        {tools.map((tool) => (

          <Card
            key={tool.name}
            onClick={() => navigate(tool.path)}
            className="
              w-48
              h-44
              cursor-pointer
              hover:shadow-xl
              hover:-translate-y-1
              transition
              duration-200
            "
          >

            <CardContent className="flex flex-col items-center justify-center gap-3 h-full">

              <img
                src={tool.icon}
                alt={tool.name}
                className="w-16 h-16 object-contain"
              />

              <p className="text-base font-medium text-center">
                {tool.name}
              </p>

            </CardContent>

          </Card>

        ))}

      </div>

    </div>
  )
}

export default Home