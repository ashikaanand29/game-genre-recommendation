# 🎮 Game Genre Recommendation System

An interactive, quiz-based web app that recommends a video game genre based on a player's personality traits and playstyle preferences — built on top of a machine learning classification model.

## 🧠 Problem Statement

Develop a machine learning model that recommends a suitable game genre for a player based on their personality traits and playstyle preferences.

## 📊 Dataset Description

**Traits used as input:**
1. Fast-paced performance
2. Strategic thinking
3. Story-oriented preference
4. Competitiveness
5. Social/Multiplayer preference

**Output label — recommended game genre:**
- Action
- Adventure
- Strategy
- FPS (First Person Shooter)
- RPG (Role Playing Game)

## ⚙️ Algorithms Explored

| Algorithm | Notes |
|---|---|
| **Decision Tree Classifier** | Splits the dataset using decision rules; easy to interpret |
| **K-Nearest Neighbor (KNN)** | Looks at similar players; predicts based on nearest neighbors |
| **Support Vector Machine (SVM)** | Finds the best boundary between genres; works well for classification |

## 🕹️ The Experience

What started as a genre-prediction model became an interactive, retro-styled quiz website:

1. **Landing page** — pixel-art scrapbook-style intro animation
2. **Intro/parallax page** — sets up the "why can't you find what you'd like?" hook
3. **Quiz page** — 5 characters, each asking one personality/playstyle question via an expanding dialogue bubble
4. **Result page** — reveals the recommended genre with a drumroll animation, then links out to Steam to browse games in that genre

User answers are (optionally) stored via Supabase for future analysis.

## 🛠️ Tech Stack

- **Frontend:** React + Vite
- **Styling:** Custom CSS (pixel/retro theme, custom fonts)
- **ML Model:** Python (`game.py`) — Decision Tree / KNN / SVM
- **Backend/Storage:** Supabase
- **Data:** `game_recommender_cleaned.xlsx`

## 🚀 Running Locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and fill in your Supabase project keys before running, if using the storage features.

## 📁 Project Structure

```
game-genre-site/
├── src/            # React components, hooks, and logic
├── public/         # Static assets
├── supabase/       # Supabase config/schema
├── game.py         # ML model (genre prediction)
├── game_recommender_cleaned.xlsx   # Training/reference dataset
└── .env.example    # Environment variable template
```

## 🙌 Acknowledgements

Built as a personality-driven twist on traditional genre recommendation — turning a classification model into a playable, shareable quiz experience.
