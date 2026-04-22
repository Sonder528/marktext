import { COMMANDS } from './index'

const goBack = win => {
  if (win && win.webContents) {
    win.webContents.send('mt::navigation-go-back')
  }
}

const goForward = win => {
  if (win && win.webContents) {
    win.webContents.send('mt::navigation-go-forward')
  }
}

export const loadNavigationCommands = commandManager => {
  commandManager.add(COMMANDS.NAVIGATION_GO_BACK, goBack)
  commandManager.add(COMMANDS.NAVIGATION_GO_FORWARD, goForward)
}
