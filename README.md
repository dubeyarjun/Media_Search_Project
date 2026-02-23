# 📸 MediaSearch - Media Library Application

A modern web application for searching and managing photos and videos from multiple sources using Redux Toolkit for state management.

## 🎯 Features

- **Dual Media Search**: Search for both photos and videos seamlessly
- **Multiple API Sources**: 
  - 📷 **Unsplash API** - High-quality photos
  - 🎬 **Pexels API** - Professional videos
- **Collection Management**: Save your favorite media to a personal collection
- **Local Storage Persistence**: Collections are automatically saved to browser storage
- **Tab-Based Navigation**: Easy switching between photos and videos
- **Toast Notifications**: User feedback for actions (add/remove from collection)
- **Responsive Design**: Works on all device sizes with Tailwind CSS
- **Real-time Search**: Instant results from multiple sources

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router DOM
- **Notifications**: React Toastify
- **APIs**: Unsplash, Pexels

## 📁 Project Structure

```
src/
├── api/
│   └── mediaApi.js           # API calls to Unsplash & Pexels
├── components/
│   ├── Navbar.jsx            # Navigation component
│   ├── SearchBar.jsx         # Search input component
│   ├── Tabs.jsx              # Photos/Videos tab switcher
│   ├── ResultGrid.jsx        # Grid display for search results
│   ├── ResultCard.jsx        # Individual media card
│   └── CollectionCard.jsx    # Collection item card
├── pages/
│   ├── HomePage.jsx          # Main search page
│   └── CollectionPage.jsx    # Saved collections page
├── redux/
│   ├── store.js              # Redux store configuration
│   └── features/
│       ├── searchSlice.js    # Search state management
│       └── collectionSlice.js # Collection state management
├── App.jsx                   # Main app component
├── main.jsx                  # Entry point
└── index.css                 # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or navigate to the project directory:
```bash
cd 23-Redux-Project
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory and add your API keys:
```env
VITE_UNSPLASH_KEY=your_unsplash_api_key
VITE_PEXELS_KEY=your_pexels_api_key
```

### Getting API Keys

**Unsplash API:**
1. Go to https://unsplash.com/developers
2. Create a new application
3. Copy your Access Key

**Pexels API:**
1. Go to https://www.pexels.com/api/
2. Register and get your API key
3. Copy the API key

### Running the Application

Development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173`

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 📋 State Management with Redux Toolkit

### Search Slice
Manages search functionality:
- `query`: Current search input
- `activeTab`: "photos" or "videos"
- `results`: Array of search results
- `loading`: Loading state
- `error`: Error messages

**Actions:**
- `setQuery()` - Set search query
- `setActiveTabs()` - Switch between photos/videos
- `setResults()` - Update search results
- `setLoading()` - Set loading state
- `setError()` - Set error state
- `clearResults()` - Clear results

### Collection Slice
Manages saved media collection:
- `items`: Array of saved media (persisted in localStorage)

**Actions:**
- `addCollection()` - Add item to collection
- `removeCollection()` - Remove item from collection
- `clearCollection()` - Clear entire collection
- `addedToast()` - Show success notification
- `removeToast()` - Show remove notification

## 🔄 Data Flow

```
User Search Input
    ↓
SearchBar Component → setQuery to Redux Store
    ↓
HomePage displays Tabs & ResultGrid
    ↓
ResultGrid fetches data from Unsplash/Pexels API
    ↓
Results mapped and displayed as ResultCards
    ↓
User clicks Save → addCollection action + Toast notification
    ↓
Collection stored in localStorage + Redux state
    ↓
User can view/manage collection in CollectionPage
```

## 🎨 UI Components

### ResultCard
Displays individual search results with:
- Media preview (image/video)
- Title from source
- Save button to add to collection
- Click to open original link

### CollectionCard
Displays saved collection items with:
- Media preview (image/video)
- Title
- Remove button
- Click to open original link

### Tabs
Allows switching between:
- Photos (Unsplash)
- Videos (Pexels)

## 📱 Pages

### HomePage
- Search input bar
- Tab navigation (photos/videos)
- Results grid with media cards
- Loading and error states

### CollectionPage
- Display all saved media
- Clear collection button
- Individual remove buttons
- Empty state message

## ✨ Key Features Explained

### Pagination
Photos support pagination (page parameter in API call)

### Toast Notifications
- Success when adding to collection
- Error notification when removing
- Positioned at top-center
- Auto-closes after 2 seconds

### Local Storage
Collections persist across browser sessions:
```javascript
localStorage.setItem("collection", JSON.stringify(state.items));
```

### Responsive Grid
Uses CSS Grid with Tailwind:
- Card width: `w-[18vw]`
- Height: `h-80`
- Gap: `gap-6`
- Wraps on smaller screens

## 🐛 Troubleshooting

**No results appearing?**
- Check if API keys are correctly set in `.env.local`
- Verify API keys have proper permissions
- Check browser console for errors

**Collection not persisting?**
- Check if browser's localStorage is enabled
- Look for storage quota issues
- Clear browser cache and try again

**Videos not playing?**
- Ensure autoplay and muted attributes are set
- Check browser autoplay policies
- Verify Pexels API key has video access

## 📝 Environment Variables

```env
VITE_UNSPLASH_KEY=  # Your Unsplash Access Key
VITE_PEXELS_KEY=    # Your Pexels API Key
```

## 🔐 Security Note

Never commit `.env.local` file to version control. Add it to `.gitignore`:
```
.env.local
.env.*.local
```

## 🚀 Future Enhancements

- [ ] User authentication and profiles
- [ ] Advanced filtering options
- [ ] Favorites with ratings
- [ ] Download media functionality
- [ ] Share collections
- [ ] Infinite scroll pagination
- [ ] Search history
- [ ] Dark/Light theme toggle

## 📄 License

This project is open source and available for educational purposes.

## 📧 Support

For issues or questions, please check:
- [Unsplash API Docs](https://unsplash.com/documentation)
- [Pexels API Docs](https://www.pexels.com/api/documentation/)
- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [React Documentation](https://react.dev)
