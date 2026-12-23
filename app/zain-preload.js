const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  level: (fn) => ipcRenderer.on("zain:level", (_, level) => fn(level)),
  transcript: (fn) => ipcRenderer.on("zain:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("zain:action", op, data),
  watch: (fn) => ipcRenderer.on("zain:event", (_, data) => fn(data)),
});
