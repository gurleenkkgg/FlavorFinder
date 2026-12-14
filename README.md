# FlavorFinder

A clean, modern React Native (Expo) recipe explorer mobile application built for **SODV2205-01: Mobile Application Development with React Native I** (Bow Valley College).

FlavorFinder allows users to search for meals by keyword, browse recipe categories, discover random recipes with a "Surprise Me" button, view full ingredients and cooking instructions, and save favorite recipes during their session—all powered live by **TheMealDB API** with no local database or bundled data.

---

## Team & Contributions

- **Team Name:** Team GG
- **Student:** Gurleen Kaur (100% — Sole Member)
  - Project planning, proposal, and UI wireframes
  - Axios API layer (`src/api/mealApi.js`) and custom `useApiData` hook
  - Session favorites state management (`useReducer` + React Context)
  - Reusable UI components, Flexbox/Box Model styling, and Ionicons integration
  - Navigation architecture (Stack Navigator nested inside Bottom Tab Navigator)
  - Testing, documentation, and presentation

- **GitHub Repository:** [https://github.com/gurleenkkgg/FlavorFinder](https://github.com/gurleenkkgg/FlavorFinder)

---

## Tech Stack & Architecture

- **Framework:** React Native with Expo
- **HTTP Client:** Axios (`async/await` inside `try/catch` blocks)
- **Navigation:** `@react-navigation/native`, `@react-navigation/native-stack`, `@react-navigation/bottom-tabs`
- **State Management:** React Hooks (`useState`, `useEffect`, `useReducer`, `useContext`, `useCallback`, `useRef`) + custom `useApiData` hook
- **Icons:** `@expo/vector-icons` (`Ionicons`)
- **Styling:** `StyleSheet` with Flexbox, Box Model, `position: 'absolute'`, and `useWindowDimensions`

### Project Structure

```text
FlavorFinder/
├── App.js
├── src/
│   ├── api/
│   │   └── mealApi.js
│   ├── components/
│   │   ├── CategoryCard.js
│   │   ├── ErrorMessage.js
│   │   ├── FavoriteButton.js
│   │   ├── Header.js
│   │   ├── IngredientItem.js
│   │   ├── LoadingSpinner.js
│   │   ├── MealCard.js
│   │   └── SearchBar.js
│   ├── context/
│   │   └── FavoritesContext.js
│   ├── hooks/
│   │   └── useApiData.js
│   ├── navigation/
│   │   └── AppNavigator.js
│   ├── screens/
│   │   ├── DetailsScreen.js
│   │   ├── FavoritesScreen.js
│   │   ├── HomeScreen.js
│   │   └── ListScreen.js
│   └── theme/
│       ├── colors.js
│       └── spacing.js
├── docs/
│   └── wireframes/
└── README.md
```

---

## Third-Party API Used

**TheMealDB API** (`https://www.themealdb.com/api/json/v1/1`) — free, public recipe API requiring no API key for development.

| Purpose | Endpoint |
| --- | --- |
| Search meals by name | `/search.php?s={query}` |
| List all categories | `/categories.php` |
| Meals in a category | `/filter.php?c={category}` |
| Full meal details | `/lookup.php?i={id}` |
| Random meal | `/random.php` |

---

## Screens & Screenflow

1. **Home / Search Screen (`HomeScreen.js`)**
   - Header (`FlavorFinder`), keyword `SearchBar`, horizontal `FlatList` of `CategoryCard`s, **"Surprise Me"** random recipe button, and **Popular Picks**.
2. **List Screen (`ListScreen.js`)**
   - Header with back button, result count, vertical `FlatList` of animated `MealCard`s with `FavoriteButton`, `LoadingSpinner`, `ErrorMessage` with retry, and empty-state view.
3. **Details Screen (`DetailsScreen.js`)**
   - Hero image with `position: 'absolute'` `FavoriteButton`, meal title, category & region tags, formatted `IngredientItem` rows, and cooking instructions.
4. **Favorites Screen (`FavoritesScreen.js`)**
   - Reachable from the bottom tab bar; displays session-saved meals in a `FlatList` managed by `useReducer` + `FavoritesContext`, with an empty-state card when no meals are saved.

**Navigation Flow:**  
`Bottom Tabs (Explore | Favorites)` -> `Explore Stack (Home -> List -> Details)` and `Favorites Stack (FavoritesHome -> Details)`.

---

## Setup & Running Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/gurleenkkgg/FlavorFinder.git
   cd FlavorFinder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the Expo development server**
   ```bash
   npx expo start
   ```

4. **Run on device or simulator**
   - Scan the QR code with **Expo Go** on iOS or Android, or press `a` (Android emulator), `i` (iOS simulator), or `w` (web).
