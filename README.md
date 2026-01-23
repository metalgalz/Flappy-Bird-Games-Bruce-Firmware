# **🐦Flappy Bird** 

A smooth implementation of the famous "Flappy Bird" game written in JavaScript, designed specifically to run on microcontrollers and embedded devices.

This game is designed for low-resolution screens and is **recommended for use with Lilygo T-Embed** devices running **Bruce Firmware**.

## **⚡ Quick Installation (Beginner's Guide)**

Follow these 3 simple steps to start playing immediately:

1. **Prepare the File**: Save the game code as flappy.js on your computer.  
2. **Upload**:  
   * Connect your T-Embed to WiFi (or its Hotspot) to access the **Bruce Web Interface**.  
   * Go to **File Manager**.  
   * Open the /apps folder.  
   * Upload flappy.js there.  
3. **Play**:  
   * On your T-Embed screen, open the main menu.  
   * Go to **Files** or **Launcher**.  
   * Select flappy.js to start the game\!

## **🎮 Features**

* **Physics-Based Gameplay**: Implements gravity, momentum, and collision detection for a realistic feel.  
* **Vibrant Graphics**: Features a custom color palette (Sky Blue, Pipe Green, Ground) and pixel-art assets generated via code.  
* **Score System**:  
  * Tracks current score.  
  * Saves **High Score** (Best Score) for the current session.  
* **Dynamic Environment**:  
  * Random pipe generation with varying heights.  
  * Moving clouds in the background.  
  * Scrolling ground effect.  
* **Sound Effects**: Audio feedback for jumping, scoring, and crashing (Game Over).  
* **Responsive**: Uses sprite buffering (pushSprite) for smooth 60fps-like animations without flickering.

## **🛠️ Hardware & Software Prerequisites**

This game was developed and tested in the following environment:

* **Device**: Lilygo T-Embed (Recommended)  
* **Firmware**: Bruce Firmware (supports standard display, keyboard, audio modules)

### **Display & Input Specifications**

The code automatically adapts to the screen width and height. Input is optimized for the T-Embed's rotary dial, allowing for comfortable one-handed play.

## **🕹️ Controls (Lilygo T-Embed)**

| Button / Input | Menu Function | In-Game Function |
| :---- | :---- | :---- |
| **Any Dial Input** (Press/Left/Right) | Start Game | **JUMP / Flap Wings** |
| **Button / Esc** | Exit | Exit to Menu |

*\> Note: You can press the dial, or rotate it left/right to jump. Any input works\!*

## **📂 Code Structure**

* **Configuration**: Game constants (Gravity, Speed, Pipe gaps) and Color definitions.  
* **Assets Generator**: Functions like mkSol and sBirdBody that create pixel data arrays for the graphics programmatically (saving storage space).  
* **Logic Functions**:  
  * update(): Handles physics, pipe movement, and collision checks.  
  * drawPipe(): Renders the pipes with outlines and highlights.  
* **Main Loop**: Manages the game state (Ready, Play, GameOver) and renders the frame buffer.

## **📜 License**
This project is open-source. Feel free to use and modify it according to your needs.

Made with ❤️ using JavaScript for the Bruce Firmware Community.

Github / Discord by : metalgalz

![alt text](https://github.com/metalgalz/Fishing-Legend-Games-Bruce-Firmware-For-Lilygo-T-Embed/blob/main/Pictures/LILYGO%20T-Deck.png?raw=true)
