# 🎬 Movie Watchlist App 🍿

A sleek and intuitive **mobile application** built with **React Native** that allows you to discover new movies, search for your favorites, and maintain a personal watchlist.  
Powered by **The Movie Database (TMDB) API** for up-to-date movie information.

---

## ✨ Features

- **Discover Movies:** Browse through lists of popular, top-rated, and upcoming movies.  
- **Powerful Search:** Quickly find any movie by its title.  
- **Personal Watchlist:** Add or remove movies from your watchlist to keep track of what you want to see.  
- **Detailed Information:** View movie posters, overviews, ratings, and release dates.  
- **Clean & Responsive UI:** A user-friendly interface built for a seamless mobile experience.

---

## 🛠️ Tech Stack

- **Framework:** React Native  
- **Development Environment:** Expo  
- **Routing:** React Navigation  
- **HTTP Client:** Axios  
- **Data Source:** TMDB API  

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### **Prerequisites**
- Node.js (LTS version recommended)  
- Yarn or npm  
- Expo Go app on your physical device or an emulator/simulator on your machine.  
- Expo CLI:

```bash
npm install -g expo-cli
```

---

## Setup and Installation

###1. Get a free TMDB API Key

Create an account on The Movie Database (TMDB).
In your account settings, navigate to the API section and register for a developer API key (v3 auth).

### 2. Clone the repository
```
git clone https://github.com/heetjain17/movie_watchlist.git
cd movie_watchlist
```
### 3. Install dependencies
```
npm install
# or
yarn install
```
### 4. Configure Environment Variables
Create a new file named .env in the root of the project folder.
Add your TMDB API key:
```
TMDB_API_KEY=your_api_key_here
```
### 5. Start the development server
```
npx expo start
```

This will open the Expo Developer Tools in your browser.
You can now run the app on your preferred device:

Physical device: Scan the QR code using the Expo Go app.

Emulator/simulator: Press a for Android or i for iOS in the terminal.

---
## 🤝 Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create.
Any contributions you make are greatly appreciated ❤️.

If you have suggestions for improvement:

- Fork the repository

- Create a feature branch

- Commit your changes

- Push to the branch

- Open a Pull Request
```
# Example Workflow
git checkout -b feature/AmazingFeature
git commit -m "Add some AmazingFeature"
git push origin feature/AmazingFeature
```
