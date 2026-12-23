const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pilot", {
  level: (fn) => ipcRenderer.on("zana:level", (_, level) => fn(level)),
  transcript: (fn) => ipcRenderer.on("zana:transcript", (_, text) => fn(text)),
  send: (op, data) => ipcRenderer.invoke("zana:action", op, data),
  watch: (fn) => ipcRenderer.on("zana:event", (_, data) => fn(data)),
});
