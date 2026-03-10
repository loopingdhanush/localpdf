const fs = require("fs")
const path = require("path")
const { PDFDocument } = require("pdf-lib")

async function splitPDF(filePath, outputDir) {

  const pdfBytes = fs.readFileSync(filePath)
  const pdfDoc = await PDFDocument.load(pdfBytes)

  const totalPages = pdfDoc.getPageCount()

  for (let i = 0; i < totalPages; i++) {

    const newPdf = await PDFDocument.create()
    const [page] = await newPdf.copyPages(pdfDoc, [i])
    newPdf.addPage(page)
    const pdfBytes = await newPdf.save()
    
    const outputPath = path.join(
      outputDir,
      `page-${i + 1}.pdf`
    )

    fs.writeFileSync(outputPath, pdfBytes)

  }

}

module.exports = splitPDF