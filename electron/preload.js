const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld("electronAPI", {

  openFile: (path) => ipcRenderer.invoke("open-file", path),
  showInFolder: (path) => ipcRenderer.invoke("show-in-folder", path),

  selectPDFs: () => ipcRenderer.invoke("select-pdf-files"),
  mergePDF: (files) => ipcRenderer.invoke("merge-pdf", files),
  splitPDF: (file) => ipcRenderer.invoke("split-pdf", file),
  imageToPDF: (images) => ipcRenderer.invoke("image-to-pdf", images),
   minimize: () => ipcRenderer.send("minimize-window"),
  maximize: () => ipcRenderer.send("maximize-window"),
  close: () => ipcRenderer.send("close-window")

})