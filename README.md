# LocalPad

A local-first developer scratchpad. Open source, no account, no server. Your notes never leave your browser.

Built with plain HTML, CSS, and JavaScript. No frameworks, no build step.

> Current build: Feature 15 of 22

## Features

### Writing
- Autosave to the browser (localStorage) as you type
- Save status indicator ("Saving..." and "Saved locally")
- Live word and character count
- Tab key inserts spaces instead of leaving the editor

### Notes
- Sidebar with a list of notes and a **+ New note** button
- Click a note to switch to it
- Delete notes with a confirmation prompt
- Editable note title
- Search notes by title or content
- Language selector per note (Plain text, JavaScript, Python, SQL, JSON, Shell, HTML)

### Import, export, and sharing
- Copy a note to the clipboard in one click
- Download a note as a file, with the right extension for its language

### Interface
- Landing page with project overview and a live try-it editor, responsive layout
- Dark and light theme toggle
- Theme choice is remembered between visits

## Getting started

```bash
git clone https://github.com/Yaswanth-15/LocalPad.git
cd LocalPad
```

Open `index.html` in your browser. That is all.

## Project structure

```
LocalPad/
├── index.html    # page structure
├── style.css     # styles and themes
└── script.js     # notes, storage, and all features
```

## Privacy

Everything is stored in your browser's localStorage. LocalPad makes no network requests and has no analytics. Clearing your browser data removes your notes.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) first. Use the issue and pull request templates when you open one.

## Security

Found a vulnerability? Please follow the steps in [SECURITY.md](SECURITY.md) instead of opening a public issue.

## License

Released under the [MIT License](LICENSE).
