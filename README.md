# COMP 3074 Assignment 2 - React Native Pay Calculator

**Name:** Carolyn Arevalo
**Student ID:** 101469655
**Course:** COMP 3074 Mobile App Development

## About

This is my Assignment 1 pay calculator rebuilt in React Native. It runs on the Android Emulator using Expo Go.

The app has two screens:
- **Main:** the pay calculator
- **About:** my name and student ID

You can switch screens with the navigation drawer (the ☰ button at the top). The About screen also has a Back to Calculator button.

## How the pay is calculated

The user enters hours worked, hourly rate and tax rate (as a percent, so 13 means 13%).

- 40 hours or less: pay = hours x rate, overtime pay = 0
- More than 40 hours: pay = 40 x rate, overtime pay = (hours - 40) x rate x 1.5
- Total pay = pay + overtime pay
- Tax = pay x tax rate

The app checks for empty fields, non-numbers, negative numbers and a tax rate over 100, and shows an error message instead of crashing.

## How to run it

**Option 1: Expo Snack**
Open the Snack here: PASTE YOUR SNACK LINK HERE
Then open it in Expo Go on an Android emulator or phone.

**Option 2: On your computer**
```bash
npm install
npx expo start
```
Then press `a` to open it on the Android Emulator.

## Project structure

```
App.js                  drawer and switching between screens
screens/MainScreen.js   pay calculator
screens/AboutScreen.js  name and student ID
assets/bg.png           background picture
```

## Notes

- The navigation drawer is made with React state instead of the React Navigation library. The React Navigation packages would not load in Expo Snack, so I built the drawer myself with `useState`.
- The inputs and results are stored in React state with `useState`.