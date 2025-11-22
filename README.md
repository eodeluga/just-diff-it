# Just Diff It

Paste a unified diff from your clipboard directly into the current file.  
No UI. No prompts. No panels. It just applies the diff.

## Features

- Detects unified diffs (`---`, `+++`, `@@`)
- Applies all hunks to the active file
- Silent behaviour — if the clipboard is not a diff, nothing happens
- Default keybinding: **Ctrl+Shift+V** (Cmd+Shift+V on macOS)
- No additional UI elements added to VS Code

## Usage

1. Copy a unified diff (e.g. from `git diff` or a patch file).
2. Open the file to be modified.
3. Press **Ctrl+Shift+V** (or **Cmd+Shift+V** on macOS).
4. The diff is applied in place.

To customise the keybinding, open:

Search for **Just Diff It**.
    File → Preferences → Keyboard Shortcuts
    
## Requirements

None.

## Extension Settings

The extension does not add any settings.

## Release Notes

### 0.0.1
- Initial release.
