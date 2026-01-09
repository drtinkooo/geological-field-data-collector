# Geological Field Data Collector (Mini)

A simple, client-side web application for recording geological field observations. This project is designed for **educational purposes** to demonstrate basic web development concepts and how to use Claude Code.

## 📋 Overview

This lightweight web app allows geologists and students to quickly record field observations including rock types, GPS coordinates, and notes. All data is stored locally in the browser using localStorage - no backend required!

## ✨ Features

- **Simple Data Entry Form**
  - Observation ID tracking
  - Rock type classification
  - GPS coordinates (Latitude/Longitude)
  - Notes field for additional observations

- **Data Visualization**
  - Clean table display of all saved observations
  - Automatic show/hide based on data availability

- **Data Management**
  - Save observations to browser localStorage
  - Clear all data functionality with confirmation
  - Data persists across browser sessions

- **User-Friendly Design**
  - Clean, minimal interface
  - Mobile-responsive layout
  - Clear labels and placeholders

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or build process required!

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/geological-field-data-collector.git
   ```

2. Navigate to the project directory:
   ```bash
   cd geological-field-data-collector
   ```

3. Open `index.html` in your web browser:
   - Double-click the file, or
   - Right-click and select "Open with" your browser, or
   - Use a local server (optional):
     ```bash
     # Using Python
     python -m http.server 8000

     # Using Node.js
     npx serve
     ```

4. Start recording observations!

## 📖 Usage

### Recording an Observation

1. Fill out the form fields:
   - **Observation ID**: Unique identifier (e.g., OBS-001)
   - **Rock Type**: Type of rock observed (e.g., Granite, Basalt, Limestone)
   - **Latitude**: GPS latitude coordinate
   - **Longitude**: GPS longitude coordinate
   - **Notes**: Any additional observations or descriptions

2. Click **"Save Observation"** button

3. The observation appears in the table below

### Managing Data

- **View Observations**: All saved records display automatically in the table
- **Clear Data**: Click "Clear All Data" button to remove all observations (requires confirmation)
- **Data Persistence**: Data remains saved even after closing the browser

## 🛠️ Technology Stack

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling and responsive design
- **Vanilla JavaScript** - Functionality and localStorage management
- **No frameworks** - Pure web technologies only
- **No backend** - Fully client-side application

## 📁 Project Structure

```
geological-field-data-collector/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and layout
├── script.js           # Application logic and localStorage handling
├── README.md           # This file
└── LICENSE             # MIT License
```

## 💻 Browser Compatibility

This app works on all modern browsers that support:
- HTML5
- CSS3 Grid and Flexbox
- localStorage API
- ES6 JavaScript

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🎓 Educational Purpose

This project is specifically designed to:
- Demonstrate basic web development principles
- Show how to use browser localStorage
- Illustrate form handling and validation
- Provide an example of responsive design
- Serve as a starting point for learning web development

**This is NOT intended for production use.** It lacks:
- User authentication
- Backend database
- Data export functionality
- Advanced mapping features
- Multi-user support

## 🔒 Data Storage

- Data is stored in your browser's localStorage
- Data is only accessible on the same browser and device
- Clearing browser data will delete all observations
- No data is sent to any server

## 🤝 Contributing

This is an educational demo project, but contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/improvement`)
3. Commit your changes (`git commit -m 'Add some improvement'`)
4. Push to the branch (`git push origin feature/improvement`)
5. Open a Pull Request

Please keep contributions simple and aligned with the educational purpose.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built as a demonstration of Claude Code capabilities
- Designed for geology students and field researchers
- Inspired by the need for simple, offline field data collection tools

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**Note**: This is a minimal demo application for educational purposes. For professional field work, consider using specialized GIS software or mobile apps designed for geological surveys.
