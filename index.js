// index.js

// Modules to control application life and create native browser window
const { app, BrowserWindow } = require('electron');
const path = require('path');

// This function will be called when Electron has finished
// initialization and is ready to create browser windows.
const createWindow = () => {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1152, // A common game resolution
    height: 720, // A common game resolution
    icon: path.join(__dirname, 'icon.png'), // Use the png for all platforms
    webPreferences: {
      // The preload script is a bridge between Node.js and your web content.
      preload: path.join(__dirname, 'preload.js'),
      // It's recommended to keep these settings for security,
      // but you might need to adjust them depending on your game's needs.
      contextIsolation: true,
      nodeIntegration: false,
    }
  });

  // and load the index.html from your Phaser game's dist folder.
  // Make sure you have a 'dist' folder in your project root.
  mainWindow.loadFile(path.join(__dirname, 'dist/index.html'));

  // Optional: Open the DevTools for debugging.
  // mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished initialization.
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed, except on macOS.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
