const { ipcRenderer } = window.electron;

export async function pickDirectory() {
  const result = await ipcRenderer.invoke('picker:dir');
  if (result.canceled) {
    return '';
  }

  const path = result.filePaths[0];
  return path.endsWith('/') ? path : `${path}/`;
}
