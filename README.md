# United States GDP - Bar Chart

This is my D3.js bar chart of the United States GDP, quarter by quarter. I built it during my Master 2 for the freeCodeCamp project *Visualize Data with a Bar Chart*.

## Live demo

[Open the chart in your browser](https://nourbenmansour.github.io/Visualize-Data-with-a-Bar-Chart/) and move your mouse over a bar to see its date and GDP.

[![Preview of the United States GDP bar chart](preview.png)](https://nourbenmansour.github.io/Visualize-Data-with-a-Bar-Chart/)

## What the chart does

- Each bar is one quarter
- The X axis uses a time scale, the Y axis a linear one
- Both axes have a title
- The tooltip follows the mouse
- The hovered bar changes colour
- In a narrow window, you can scroll sideways to see the whole chart

## Built with

- HTML5
- CSS3
- JavaScript
- [D3.js v7](https://d3js.org/)

## Data

The figures come from the [freeCodeCamp GDP dataset](https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json) and are in billions of dollars.

## Run it locally

1. Clone the repository:

   ```bash
   git clone https://github.com/nourbenmansour/Visualize-Data-with-a-Bar-Chart.git
   ```

2. Open `index.html` in your browser. An internet connection is needed to load D3.js and the data.

## Tests

The freeCodeCamp test suite is included. In the live demo, open the test menu, choose D3: Bar Chart and click Run Tests.

## Author

Nour Ben Mansour