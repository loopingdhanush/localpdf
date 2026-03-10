const fs = require("fs")
const sharp = require("sharp")
const { PDFDocument } = require("pdf-lib")

async function imageToPDF(imagePaths, outputPath) {

  const pdfDoc = await PDFDocument.create()

  for (const imgPath of imagePaths) {

    const imageBuffer = fs.readFileSync(imgPath)
    const metadata = await sharp(imageBuffer).metadata()

    let image

    if (metadata.format === "png") {
      image = await pdfDoc.embedPng(imageBuffer)
    } else {
      image = await pdfDoc.embedJpg(imageBuffer)
    }

    const page = pdfDoc.addPage([
      image.width,
      image.height
    ])

    page.drawImage(image, {
      x: 0,
      y: 0,
      width: image.width,
      height: image.height
    })

  }
  const pdfBytes = await pdfDoc.save()
  
  fs.writeFileSync(outputPath, pdfBytes)
}

module.exports = imageToPDF