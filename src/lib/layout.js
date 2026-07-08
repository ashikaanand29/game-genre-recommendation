// Position/size of every extracted asset, expressed as a percentage of its
// section's box (each section is a full-viewport 1366x768-ratio panel).
// [left%, top%, width%, height%]
export const LAYOUT = {
  sec1: {
    controller: [64.79, 19.14, 15.89, 20.18],
    cat: [17.28, 20.83, 13.62, 20.44],
    bear: [47.88, 61.72, 11.86, 22.14],
    mushroom: [4.47, 75.13, 11.64, 19.4],
    sword: [84.48, 53.65, 10.83, 19.27],
    duck: [42.68, 8.46, 10.98, 18.49],
    bird: [26.79, 68.88, 10.69, 18.36],
    cloud: [65.3, 78.39, 22.47, 16.15],
    cursor1: [4.25, 8.72, 5.86, 14.71],
    text_heythere: [16.11, 42.32, 69.55, 17.58],
  },
  sec2: {
    headphones: [51.76, 7.42, 16.69, 36.2],
    handheld: [75.77, 9.51, 21.16, 31.25],
    alien: [66.18, 39.71, 16.54, 29.43],
    joystick: [51.39, 56.38, 16.91, 37.11],
    pinkconsole: [76.21, 55.6, 21.01, 36.2],
    text_line1: [3.88, 17.45, 45.39, 12.89],
    text_line2: [3.88, 30.99, 41.0, 12.89],
    text_line3: [3.88, 43.1, 40.26, 14.19],
    text_line4: [3.88, 57.94, 38.07, 12.89],
    text_line5: [3.88, 71.48, 46.85, 12.89],
  },
  sec3: {
    char1_wizard: [8.42, 59.77, 12.15, 30.08],
    char2_mushroomguy: [25.26, 59.77, 12.52, 30.08],
    char3_frog: [42.46, 59.77, 13.18, 30.08],
    char4_knight: [60.4, 59.77, 16.25, 30.08],
    char5_ninja: [81.48, 59.77, 10.32, 30.08],
    bubble1: [7.39, 42.84, 16.84, 17.58],
    bubble2: [25.84, 42.84, 16.84, 17.58],
    bubble3: [44.36, 42.84, 16.84, 17.58],
    bubble4: [62.81, 42.84, 16.84, 17.58],
    bubble5: [81.33, 42.84, 16.84, 17.58],
    text_quiztitle: [4.47, 9.77, 93.7, 15.36],
    text_justdoit: [80.23, 23.7, 12.66, 8.33],
  },
  sec4: {
    cursor_link: [45.68, 75.13, 10.83, 16.93],
    text_genre: [30.01, 46.48, 35.72, 13.8],
    text_drumroll: [21.38, 5.86, 73.06, 13.02],
    text_pleaseee: [37.77, 19.66, 35.51, 13.02],
  },
};

export function boxStyle([left, top, width, height]) {
  return {
    left: `${left}%`,
    top: `${top}%`,
    width: `${width}%`,
    height: `${height}%`,
  };
}

// Quiz questions, one per character (left to right).
// `sound` is the always-visible flavor text shown in the bubble before hover;
// `question`/`options` replace it once the bubble is hovered/opened.
export const QUESTIONS = [
  {
    key: "fastPaced",
    character: "char1_wizard",
    bubble: "bubble1",
    sound: "magic fireball!!!",
    question: "Do you like playing fast paced games?",
    options: [
      { label: "No", value: 0 },
      { label: "Maybe", value: 1 },
      { label: "Yes", value: 2 },
    ],
  },
  {
    key: "story",
    character: "char2_mushroomguy",
    bubble: "bubble2",
    sound: "room room mushrooom!!!",
    question: "Do you prefer story-driven gameplay?",
    options: [
      { label: "No", value: 0 },
      { label: "Maybe", value: 1 },
      { label: "Yes", value: 2 },
    ],
  },
  {
    key: "teamPlay",
    character: "char3_frog",
    bubble: "bubble3",
    sound: "ribbit ribbit!!",
    question: "Do you enjoy playing in teams?",
    options: [
      { label: "No", value: 0 },
      { label: "Maybe", value: 1 },
      { label: "Yes", value: 2 },
    ],
  },
  {
    key: "competition",
    character: "char4_knight",
    bubble: "bubble4",
    sound: "clink clash!!!",
    question: "How competitive are you?",
    options: [
      { label: "Low", value: 0 },
      { label: "Medium", value: 1 },
      { label: "High", value: 2 },
    ],
  },
  {
    key: "strategy",
    character: "char5_ninja",
    bubble: "bubble5",
    sound: "ding ding ding ding ding ding!!!",
    question: "Do you like strategy-based decision making?",
    options: [
      { label: "No", value: 0 },
      { label: "Yes", value: 1 },
    ],
  },
];
