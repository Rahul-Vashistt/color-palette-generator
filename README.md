# Color Palette Generator

A modern and responsive color palette generator built with **React**, **Vite**, and **Tailwind CSS**. Generate random color palettes instantly, lock your favorite colors, and revisit your recently generated palettes.

## Features

* Generate a new color palette with a single click
* Press the **Spacebar** to generate a new palette
* Lock individual colors to keep them while generating new ones
* Lock or unlock all colors at once
* Copy hex color codes (if implemented in the `Swatch` component)
* Automatically save the current palette using Local Storage
* Keep a history of the five most recently generated palettes
* Restore any recent palette with a single click
* Reset the palette and clear history
* Responsive design for desktop and mobile

## Tech Stack

* React
* Vite
* Tailwind CSS
* JavaScript (ES6+)
* React Hooks
* Lucide React
* React Toastify

## Preview

![Color Palette Generator Preview](assets/preview.png)

## Getting Started

### Clone the repository

```bash
git clone https://github.com/Rahul-Vashistt/color-palette-generator.git
```

### Navigate to the project

```bash
cd color-palette-generator
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Project Structure

```text
color-palette-generator/
├── assets/
│   └── preview.png
├── public/
├── src/
│   ├── Components/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## How It Works

1. Generate a random five-color palette.
2. Lock any colors you want to keep.
3. Generate a new palette—the locked colors remain unchanged.
4. Restore previously generated palettes from the history section.
5. Your current palette and recent history are automatically saved in Local Storage.

## Future Improvements

* Export palettes as PNG or PDF
* Download palette as JSON
* Generate palettes from an uploaded image
* Support different color formats (RGB, HSL, CMYK)
* Dark mode
* Share palettes via URL
* Favorite palettes section

## Contributing

Contributions are welcome! Feel free to fork the repository, create a feature branch, and submit a pull request.

## License

This project is licensed under the MIT License.
