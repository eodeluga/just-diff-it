import * as vscode from 'vscode'

/*
  Returns true only if text looks like a standard unified diff.
*/
const isUnifiedDiff = (text: string): boolean => {
  return (
    /^---\s.+\n\+\+\+\s.+/m.test(text) &&
    /^@@\s+-\d+(?:,\d+)?\s+\+\d+(?:,\d+)?\s+@@/m.test(text)
  )
}

/*
  Parses unified diff hunks.
*/
const parseUnifiedDiff = (diff: string) => {
  const lines = diff.split('\n')
  const hunks: {
    oldStart: number
    oldCount: number
    newLines: string[]
  }[] = []

  let i = 0
  while (i < lines.length) {
    const header =
      /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(lines[i])

    if (!header) {
      i++
      continue
    }

    const oldStart = parseInt(header[1])
    const oldCount = parseInt(header[2] || '1')
    const newLines: string[] = []

    i++

    while (i < lines.length && !lines[i].startsWith('@@')) {
      const line = lines[i]

      if (line.startsWith('+') && !line.startsWith('+++')) {
        newLines.push(line.slice(1))
      }

      i++
    }

    hunks.push({ oldStart, oldCount, newLines })
  }

  return hunks
}

export const activate = (context: vscode.ExtensionContext) => {
  const disposable = vscode.commands.registerCommand('pasteDiff.apply', async () => {
    const editor = vscode.window.activeTextEditor
    if (!editor) {
      return
    }

    const clipboard = await vscode.env.clipboard.readText()
    if (!isUnifiedDiff(clipboard)) {
      return
    }

    const hunks = parseUnifiedDiff(clipboard)
    if (hunks.length === 0) {
      return
    }

    const doc = editor.document
    const edit = new vscode.WorkspaceEdit()

    for (let i = hunks.length - 1; i >= 0; i--) {
      const h = hunks[i]

      const startPos = doc.lineAt(h.oldStart - 1).range.start
      const endPos =
        h.oldCount === 0
          ? startPos
          : doc.lineAt(h.oldStart - 1 + (h.oldCount - 1)).range.end

      edit.replace(doc.uri, new vscode.Range(startPos, endPos), h.newLines.join('\n'))
    }

    await vscode.workspace.applyEdit(edit)
  })

  context.subscriptions.push(disposable)
}

export const deactivate = () => {}
