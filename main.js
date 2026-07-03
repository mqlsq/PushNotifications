const {app, BrowserWindow, ipcMain, dialog, Menu} = require('electron')
const path = require('path')
const Store = require('electron-store')

// Initialize store in main process to register IPC handlers for renderer
const store = new Store()

// global
let win

process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true';

function createWindow () {
  win = new BrowserWindow({
    title: 'Push Notifications Tester',
    width: 800,
    height: 700,
    icon: path.join(__dirname, 'Icon/Icon.icns'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  win.loadFile('index.html')
  win.webContents.openDevTools()

  win.on('closed', () => {
    win = null
  })

  createMenu()
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (win === null) {
    createWindow()
  }
})

// IPC handlers for file dialogs (replaces removed `remote` module)
ipcMain.handle('dialog:openAuthCert', async () => {
  const result = await dialog.showOpenDialog(win, {
    title: 'Select Apple Push Certificate',
    properties: ['openFile'],
    filters: [
      { name: 'PKCS #12', extensions: ['p12'] }
    ]
  })
  if (result.canceled || result.filePaths.length === 0) return null
  return result.filePaths[0]
})

ipcMain.handle('dialog:openAuthToken', async () => {
  const result = await dialog.showOpenDialog(win, {
    title: 'Select Apple Push Authentication Token',
    properties: ['openFile'],
    filters: [
      { name: 'Auth Key', extensions: ['p8'] }
    ]
  })
  if (result.canceled || result.filePaths.length === 0) return null
  return result.filePaths[0]
})

// https://pracucci.com/atom-electron-enable-copy-and-paste.html
function createMenu() {
  const application = {
    label: "Push Notification Tester",
    submenu: [
      {
        label: "New",
        accelerator: "Command+N",
        click: () => {
          if (win === null) {
            createWindow()
          }
        }
      },
      {
        type: "separator"
      },
      {
        label: "Quit",
        accelerator: "Command+Q",
        click: () => {
          app.quit()
        }
      }
    ]
  }

  const edit = {
    label: "Edit",
    submenu: [
      { role: "undo" },
      { role: "redo" },
      { type: "separator" },
      { role: "cut" },
      { role: "copy" },
      { role: "paste" },
      { role: "selectAll" }
    ]
  }

  const template = [
    application,
    edit
  ]

  Menu.setApplicationMenu(Menu.buildFromTemplate(template))
}
