# Simon Game

A classic, interactive Simon Says game built with vanilla JavaScript, HTML, and CSS. Challenge yourself to repeat increasingly longer sequences of colors and sounds!

## 🎮 Game Overview

Simon Game is a memory and reaction time game where players must follow and repeat a growing sequence of colored buttons. Each button plays a unique sound when pressed, making the game both visual and audio-based.

## ✨ Features

- **Interactive Color Buttons**: Four colored buttons (red, green, blue, yellow) that respond to clicks
- **Sound Effects**: Each button produces a distinct sound
- **Progressive Difficulty**: Sequences get longer with each successful round
- **Game Status Feedback**: Clear indication of game state and instructions
- **Responsive Design**: Works on different screen sizes
- **Score Tracking**: Tracks your current level/score

## 📁 Project Structure

```
SimonGame/
├── index.html      # Main HTML structure
├── index.js        # Game logic and functionality
├── styles.css      # Styling and responsive design
├── sounds/         # Audio files for game sounds
│   ├── red.mp3
│   ├── green.mp3
│   ├── blue.mp3
│   ├── yellow.mp3
│   └── wrong.mp3
└── README.md       # Project documentation
```

## 🚀 How to Play

1. **Start the Game**: Open `index.html` in your web browser
2. **Click "Start"**: Press the start button to begin
3. **Watch the Sequence**: The game will flash a sequence of colors and play corresponding sounds
4. **Repeat the Sequence**: Click the colored buttons in the same order as the game showed
5. **Advance Levels**: Successfully repeat the sequence to move to the next level (sequence gets longer)
6. **Game Over**: If you make a mistake, the game ends. Try again to beat your score!

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Styling, animations, and responsive design
- **JavaScript (Vanilla)**: Game logic, event handling, and DOM manipulation
- **Audio API**: Playing sound effects

## 💻 Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/Prani897/SimonGame.git
   ```

2. Navigate to the project directory:
   ```bash
   cd SimonGame
   ```

3. Open `index.html` in your web browser:
   - Simply double-click the file, or
   - Use a local server (recommended for better audio playback):
     ```bash
     python -m http.server 8000
     # or
     npx http-server
     ```

4. Visit `http://localhost:8000` in your browser

## 🎯 Game Rules

- Follow the exact sequence shown by the game
- Each successful sequence adds one more color
- The game gets progressively faster and more challenging
- One mistake ends the game
- Try to beat your personal best!

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this repository and submit pull requests for any improvements!

---

**Enjoy playing Simon Game!** 🎨🎵
