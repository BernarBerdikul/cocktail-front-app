# 🍸 CocktailDB React App

A modern React application for browsing cocktail recipes using TheCocktailDB API.

## Features

- **Home Page**: Welcome page with app introduction and features
- **Cocktail List**: Browse cocktails by first letter (A-Z)
- **Cocktail Detail**: Detailed view of each cocktail with:
  - High-quality images
  - Complete ingredient list with measurements
  - Step-by-step instructions
  - Category and type information
  - Glassware recommendations
  - Tags (when available)
- **🌐 Multilingual Support**: Available in 4 languages:
  - 🇺🇸 English
  - 🇪🇸 Spanish (Español)
  - 🇫🇷 French (Français)
  - 🇩🇪 German (Deutsch)

## Tech Stack

- **React 18** - Frontend framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **React i18next** - Internationalization framework
- **i18next Browser Language Detector** - Automatic language detection
- **CSS3** - Styling with modern layouts and animations
- **TheCocktailDB API** - Cocktail data source

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd cocktail-app
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Usage

This app uses the free TheCocktailDB API:
- **Browse by letter**: `https://www.thecocktaildb.com/api/json/v1/1/search.php?f={letter}`
- **Get cocktail details**: `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i={id}`

## Project Structure

```
src/
├── components/
│   ├── Header.js              # Navigation header with language selector
│   ├── Header.css
│   ├── Footer.js              # App footer
│   ├── Footer.css
│   ├── LanguageSelector.js    # Language switcher component
│   └── LanguageSelector.css
├── pages/
│   ├── Home.js                # Landing page
│   ├── Home.css
│   ├── CocktailList.js        # Browse cocktails
│   ├── CocktailList.css
│   ├── CocktailDetail.js      # Individual cocktail details
│   └── CocktailDetail.css
├── locales/                   # Translation files
│   ├── en/translation.json    # English translations
│   ├── es/translation.json    # Spanish translations
│   ├── fr/translation.json    # French translations
│   └── de/translation.json    # German translations
├── i18n.js                    # Internationalization configuration
├── App.js                     # Main app component with routing
├── App.css                   # Global styles
└── index.js                  # App entry point
```

## Features in Detail

### Home Page
- Hero section with call-to-action
- Feature highlights
- Responsive design

### Cocktail List
- Alphabet filter (A-Z)
- Grid layout of cocktail cards
- Loading states and error handling
- Lazy image loading

### Cocktail Detail
- Large hero image
- Organized ingredient list
- Formatted instructions
- Responsive two-column layout
- Back navigation

## Responsive Design

The app is fully responsive and works well on:
- Desktop computers
- Tablets
- Mobile phones

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Acknowledgments

- [TheCocktailDB](https://www.thecocktaildb.com/) for providing the free API
- React team for the amazing framework
- All the cocktail enthusiasts out there! 🍹

