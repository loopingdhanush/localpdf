const { ipcMain, dialog, shell } = require("electron")
const mergePDFs = require("../tools/mergePdf")
const imageToPDF = require("../tools/imageToPdf")
const splitPDF = require("../tools/splitPdf")

function registerPDFHandlers() {

  ipcMain.handle("merge-pdf", async (event, filePaths) => {
    const result = await dialog.showSaveDialog({
      defaultPath: "merged.pdf",
      filters: [{ name: "PDF", extensions: ["pdf"] }]
    })
    if (result.canceled) return null
    await mergePDFs(filePaths, result.filePath)
    return result.filePath
  })

  ipcMain.handle("split-pdf", async (event, filePath) => {
  const result = await dialog.showOpenDialog({
    properties: ["openDirectory"]
  })
  if (result.canceled) return null
  const outputDir = result.filePaths[0]
  await splitPDF(filePath, outputDir)
  
  return outputDir
  })

  ipcMain.handle("image-to-pdf", async (event, imagePaths) => {

  const result = await dialog.showSaveDialog({
    defaultPath: "images.pdf",
    filters: [{ name: "PDF", extensions: ["pdf"] }]
  })

  if (result.canceled) return null
  await imageToPDF(imagePaths, result.filePath)
  return result.filePath
  })

  ipcMain.handle("open-file", async (event, filePath) => {
  await shell.openPath(filePath)
  })

  ipcMain.handle("show-in-folder", async (event, filePath) => {
  shell.showItemInFolder(filePath)
  })

}
module.exports = registerPDFHandlers

