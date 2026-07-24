# Note IT 📝✨

**Note IT** is a premium, cross-platform Markdown note-taking application designed for writing on Web, Desktop (Electron), and Mobile (Capacitor/Android). It offers a distraction-free, elegant writing environment featuring genuine glassmorphism, smooth animations, and rich utility tools.

---

## 🚀 Key Features

### 1. WYSIWYG & Markdown Editor (MDX)
- Power-packed writing environment utilizing **MDX Editor**.
- A full-featured formatting toolbar supporting **Headings, Bold, Italic, Underline, Blockquotes, bulleted/numbered lists, inline links, and tables**.
- Live character and word counters in the editor status bar.

### 2. Media & Camera Integration (Capacitor)
- Upload images from your local gallery.
- Capture photos directly from your mobile camera to insert inline as base64-encoded images.

### 3. Personalization & Themes
- Choose between 7 curated note-specific themes (Eclipse, Sophisticated, Forest, Sea Green, Midnight, Organic, Obsidian).
- Premium background images and CSS variables that shift seamlessly.
- Global light/dark mode support.

### 4. Smart Note Management
- Tag-based organization and instant search filtering.
- Multi-note selection and bulk deletion.
- A **5-second Undo Delete** grace period with toast notifications to prevent accidental data loss.
- Debounced auto-save (1-second delay) keeps notes locally preserved.

### 5. Rich Export Options
- **Markdown (.md)**: Download notes as clean Markdown files.
- **PDF (.pdf)**: Download formatted PDFs. On mobile, it generates the file in cache and invokes the native sharing/saving panel.
- **Share Sheet**: Copy text directly to the clipboard or share note contents using native platform share dialogs.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | **React 19** & **Vite 5** | High-performance, reactive UI development with fast HMR. |
| **Editor** | **@mdxeditor/editor** | Provides the rich-text-to-markdown translation and toolbar. |
| **Icons** | **Lucide React** | Sleek, vector-based line icons. |
| **PDF Generation** | **jsPDF** | Handles converting Markdown content to printable multi-page PDFs. |
| **Desktop Wrapper** | **Electron** | Compiles the web app into a fully-packaged Windows/macOS app. |
| **Mobile Integration**| **Capacitor 8** | Bridges web tech to Android native APIs (Camera, Share, Filesystem). |

---

## 📂 Project Structure

```
note-it/
├── android/               # Native Android application folder (Capacitor)
├── assets/                # Design assets (app icon)
├── electron/              # Electron main process source files
├── public/                # Static public assets
├── src/                   # React app source files
│   ├── components/        # UI components (Sidebar, Editor, Home)
│   ├── App.jsx            # Main app controller & state
│   ├── index.css          # Design system, CSS variables & animations
│   └── main.jsx           # React bootloader
├── capacitor.config.json  # Capacitor platform configuration
├── vite.config.js         # Vite bundler & Electron plugin configuration
└── package.json           # Scripts and dependencies
```

---

## 💻 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Android Studio](https://developer.android.com/studio) (for running/building the Android application)

### Installation
1. Clone the repository and navigate into it:
   ```bash
   cd note-it
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```

### Running the App

#### 🌐 Web (Vite Dev Server)
Run a local development server in your browser:
```bash
npm run dev
```

#### 🖥️ Desktop (Electron)
Run the desktop app directly:
```bash
# Build the client assets first, then launch Electron
npm run build
```
This script runs `vite build` followed by `electron-builder` to bundle the app and create setup files in the `release/` directory.

#### 📱 Mobile (Capacitor / Android)
1. Build the web app and synchronize changes into the Android platform directory:
   ```bash
   npm run mobile:sync
   ```
2. Open Android Studio to compile and deploy on an emulator or a physical device:
   ```bash
   npm run mobile:open
   ```

---

## 📝 License
This project is open-source. Feel free to modify and distribute under your preferred terms!
