// Exact port of the trained scikit-learn DecisionTreeClassifier from game.py.
// Feature encoding matches the Python OrdinalEncoder category order:
//   Fast_Paced:  0=no, 1=sometimes, 2=yes
//   Story:       0=no, 1=sometimes, 2=yes   (unused by the tree, kept for the stored record)
//   Team_Play:   0=no, 1=sometimes, 2=yes
//   Competition: 0=low, 1=medium, 2=high
//   Strategy:    0=no, 1=yes
//
// Tree structure (from sklearn export_text on the cleaned dataset):
// |--- Team_Play <= 1.50
// |   |--- Fast_Paced <= 0.50
// |   |   |--- class: RPG
// |   |--- Fast_Paced >  0.50
// |   |   |--- Competition <= 0.50
// |   |   |   |--- Strategy <= 0.50
// |   |   |   |   |--- class: Adventure
// |   |   |   |--- Strategy >  0.50
// |   |   |   |   |--- class: Strategy
// |   |   |--- Competition >  0.50
// |   |   |   |--- class: Action
// |--- Team_Play >  1.50
// |   |--- Competition <= 1.50
// |   |   |--- Competition <= 0.50
// |   |   |   |--- class: Strategy
// |   |   |--- Competition >  0.50
// |   |   |   |--- class: Adventure
// |   |--- Competition >  1.50
// |   |   |--- class: FPS

export function predictGenre({ fastPaced, story, teamPlay, competition, strategy }) {
  if (teamPlay <= 1.5) {
    if (fastPaced <= 0.5) {
      return "RPG";
    }
    if (competition <= 0.5) {
      return strategy <= 0.5 ? "Adventure" : "Strategy";
    }
    return "Action";
  }
  if (competition <= 1.5) {
    return competition <= 0.5 ? "Strategy" : "Adventure";
  }
  return "FPS";
}

export const GENRE_INFO = {
  Action: {
    popularGames: ["Grand Theft Auto V", "Elden Ring", "God of War", "Devil May Cry 5"],
    steamUrl: "https://store.steampowered.com/genre/Action/",
  },
  Adventure: {
    popularGames: [
      "The Legend of Zelda: Tears of the Kingdom",
      "Red Dead Redemption 2",
      "Hades",
      "Firewatch",
    ],
    steamUrl: "https://store.steampowered.com/genre/Adventure/",
  },
  RPG: {
    popularGames: ["Baldur's Gate 3", "The Witcher 3: Wild Hunt", "Elden Ring", "Persona 5 Royal"],
    steamUrl: "https://store.steampowered.com/genre/RPG/",
  },
  Strategy: {
    popularGames: ["Civilization VI", "Age of Empires IV", "XCOM 2", "Total War: Warhammer III"],
    steamUrl: "https://store.steampowered.com/genre/Strategy/",
  },
  FPS: {
    popularGames: ["Counter-Strike 2", "Call of Duty: Warzone", "Valorant", "Apex Legends"],
    steamUrl: "https://store.steampowered.com/tags/en/FPS/",
  },
};
