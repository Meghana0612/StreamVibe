# StreamVibe 🎬

A modern, responsive streaming platform built using **React.js and Vite**, inspired by popular OTT platforms. StreamVibe provides an interactive browsing experience with show discovery, genre filtering, search, detailed show information, cast details, personalized watchlists, and user ratings.

## 🚀 Live Demo

**Live Website:** https://stream-vibe-jade.vercel.app/

**GitHub Repository:** https://github.com/Meghana0612/StreamVibe

## ✨ Features

### Week 1 – Frontend Development
- Responsive navigation bar
- Hero section with featured content
- Video player with playback controls
- Trending shows section
- Reusable React components
- Dynamic show cards using props
- Horizontal scrolling show rows
- Dark-themed user interface
- Hover animations on show cards

### Week 2 – Interactive Features
- Dynamic genre filtering
- Show details popup modal
- Add shows to My Watchlist
- Remove shows from My Watchlist
- Prevent duplicate watchlist entries
- Dynamic watchlist counter in navigation bar
- Keyboard interaction – press Escape to close the modal
- Interactive navigation links

### Week 3 – API Integration and Routing
- Integrated TVMaze API to fetch show information
- Dynamic show search functionality
- Individual show details pages
- React Router navigation
- Dynamic routing using show IDs
- Loading and error handling
- Cast and character information using API integration

### Week 4 – Context API, Ratings and Persistence
- Created WatchlistContext using React Context API
- Shared watchlist state across components using useContext
- Added and removed shows from the watchlist
- Stored complete show information in the watchlist
- Persistent watchlist using localStorage
- Created an interactive 1–5 star rating component
- Saved individual show ratings using localStorage
- Dedicated My Watchlist page
- Responsive layout for mobile devices

## 🛠️ Tech Stack

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- React Router DOM
- React Context API
- TVMaze REST API
- Browser localStorage
- Git and GitHub
- Vercel (Deployment)

## 📂 Project Structure

```text
StreamVibe/
├── public/
│   ├── posters/
│   └── flower.mp4
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── ShowCard.jsx
│   │   ├── ShowRow.jsx
│   │   └── StarRating.jsx
│   ├── context/
│   │   └── WatchlistContext.jsx
│   ├── pages/
│   │   ├── ShowPage.jsx
│   │   └── WatchlistPage.jsx
│   ├── data/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── screenshots/
├── package.json
└── vite.config.js
```

## 💻 Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Meghana0612/StreamVibe.git
   ```

2. Navigate into the project folder:

   ```bash
   cd StreamVibe
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal.

## 📚 Learning Outcomes

- Building reusable React functional components
- Managing state using useState
- Sharing state using React Context API and useContext
- Handling events and user interactions
- Passing data through props
- Rendering dynamic lists using map()
- Filtering and searching data
- Conditional rendering
- Fetching external API data using fetch()
- Managing side effects using useEffect
- Implementing dynamic routing using React Router
- Handling API loading and error states
- Persisting application data using localStorage
- Creating interactive star ratings
- Building responsive layouts using CSS
- Using GitHub for version control
- Building and deploying React applications using Vercel

## 👩‍💻 Developer

**Meghana**

GitHub: https://github.com/Meghana0612

Project Repository: https://github.com/Meghana0612/StreamVibe