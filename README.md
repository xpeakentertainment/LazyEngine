<p align="center">
  <img src="img/logo.png" width="96" alt="LazyEngine logo">
</p>

<h1 align="center">LazyEngine</h1>

<p align="center">
  <b>Free game maker for Windows.</b> Make 2D and 3D games with visual nodes or code (Lua, JavaScript, Python) and export them as a Windows <code>.exe</code> or an Android <code>.apk</code>.
</p>

<p align="center">
  <a href="https://xpeakentertainment.github.io/LazyEngine/download/"><b>⬇️ Download for Windows</b></a> ·
  <a href="https://xpeakentertainment.github.io/LazyEngine/">Website</a> ·
  <a href="https://xpeakentertainment.github.io/LazyEngine/games/">Play the demo games</a> ·
  <a href="https://xpeakentertainment.github.io/LazyEngine/learn/">Learn</a> ·
  <a href="https://xpeakentertainment.github.io/LazyEngine/es/">Español</a>
</p>

<p align="center">
  <img src="img/s_editor2d.png" alt="LazyEngine 2D editor" width="900">
</p>

## Features

- **2D and 3D games** — platformers, top-down adventures, shooters, first-person mazes and open worlds with terrain, water and lights.
- **Visual nodes** — 125 blocks for events, movement, logic, math, sound and more. No typing needed.
- **Real code** — write scripts in **Lua**, **JavaScript** or **Python** with a simple API (`find()`, `spawn()`, `setVar()`, `sfx()`…).
- **One-click export** — Windows `.exe`, Android `.apk` (7.0+) or a single `.html` page. Choose the icon, name, description, version, resolution, window size and more.
- **22 drag-and-drop behaviors** — platformer, top-down, follow, patrol, shooter, health, first/third-person camera, 3D car…
- **36 object types**, tile maps, physics, particles and automatic touch controls for phones.
- **Import your assets** — images and sprite sheets, sounds and music, 3D models (`.glb`, `.gltf`, `.obj`), fonts and scripts.
- **8 templates** — 5 in 2D and 3 in 3D, ready to play and modify.
- **Small and offline** — a single ~4 MB program, no account, no internet needed. English and Spanish interface.

## Download

👉 **[Download LazyEngine for Windows](https://xpeakentertainment.github.io/LazyEngine/download/)** (free, Windows 10/11)

Or get the file directly from this repository: [`files/LazyEngine.exe`](files/LazyEngine.exe) · [`files/LazyEngine.zip`](files/LazyEngine.zip)

> **“Windows protected your PC”?** LazyEngine is new and not digitally signed yet. Click **More info → Run anyway**.

## Screenshots

| Templates | 3D editor + Lua | Export settings |
|---|---|---|
| <img src="img/s_wizard.png" alt="New project wizard"> | <img src="img/s_editor3d.png" alt="3D editor with Lua code"> | <img src="img/s_export.png" alt="Export settings"> |

## Scripting example (Lua)

```lua
function onStart(self)
  setVar("coins", 0)
  showMessage("Collect all the coins!", 2)
end

function onCollision(self, other)
  if other:hasTag("coin") then
    other:destroy()
    addVar("coins", 1)
    sfx("coin")
  end
end
```

The same API works in JavaScript and Python. See the full reference on the [Learn page](https://xpeakentertainment.github.io/LazyEngine/learn/#api).

## Requirements

- Windows 10 or Windows 11 (64-bit)
- Microsoft Edge (included with Windows)
- Exported `.apk` games: Android 7.0 or newer

---

## Español

**LazyEngine** es un creador de juegos **gratis** para Windows. Crea juegos 2D y 3D con nodos visuales o con código (Lua, JavaScript o Python) y expórtalos como `.exe` para Windows o `.apk` para Android.

- 👉 **[Descargar LazyEngine](https://xpeakentertainment.github.io/LazyEngine/es/descargar/)**
- 🎮 **[Jugar a los juegos de ejemplo](https://xpeakentertainment.github.io/LazyEngine/es/juegos/)**
- 📘 **[Aprende a usarlo](https://xpeakentertainment.github.io/LazyEngine/es/aprende/)**

> Si Windows muestra **“Windows protegió tu PC”**, pulsa **Más información → Ejecutar de todas formas**.

---

<p align="center">Made with ❤️ by <b>XPEAK Entertainment</b></p>
