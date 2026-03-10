const { app, BrowserWindow, ipcMain, dialog } = require("electron")
const path = require("path")
const registerPDFHandlers = require("./ipc/pdfHandlers")

function createWindow() {

  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    frame: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true
    }
  })

  win.loadURL("http://localhost:5173")
}

app.whenReady().then(() => {
  createWindow()
   registerPDFHandlers()
})

ipcMain.handle("select-pdf-files", async () => {
  const result = await dialog.showOpenDialog({
    properties: ["openFile", "multiSelections"],
    filters: [
      { name: "PDF Files" }
    ]
  })

  return result.filePaths
})

ipcMain.on("minimize-window", () => {
  BrowserWindow.getFocusedWindow().minimize()
})

ipcMain.on("maximize-window", () => {
  const win = BrowserWindow.getFocusedWindow()
  win.isMaximized() ? win.unmaximize() : win.maximize()
})

ipcMain.on("close-window", () => {
  BrowserWindow.getFocusedWindow().close()
})

