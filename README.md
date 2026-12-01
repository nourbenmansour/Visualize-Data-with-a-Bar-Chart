# United States GDP - Bar Chart

**United States GDP - Bar Chart** est un projet réalisé avec D3.js qui affiche les données trimestre par trimestre. Je l'ai développé pendant mon Master 2 pour le projet freeCodeCamp *Visualize Data with a Bar Chart*.

## Live Demo

[Ouvrir la Live Demo](https://nourbenmansour.github.io/Visualize-Data-with-a-Bar-Chart/), puis passer la souris sur une bar pour voir sa date et son GDP.

[![United States GDP - Bar Chart](preview.png)](https://nourbenmansour.github.io/Visualize-Data-with-a-Bar-Chart/)

## Features

- Chaque bar représente un trimestre
- L'axe X utilise un time scale et l'axe Y un linear scale
- Les deux axes ont un titre
- Le tooltip suit la souris
- La bar change de couleur au hover
- Dans une fenêtre étroite, un scroll horizontal permet de voir tout le chart

## Tech Stack

- HTML5
- CSS3
- JavaScript
- [D3.js v7](https://d3js.org/)

## Dataset

Les données proviennent du [freeCodeCamp GDP dataset](https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json). Les valeurs sont en milliards de dollars.

## Run Locally

1. Cloner le repository :

   ```bash
   git clone https://github.com/nourbenmansour/Visualize-Data-with-a-Bar-Chart.git
   ```

2. Ouvrir `index.html` dans le browser. Une connexion Internet est nécessaire pour charger D3.js et les données.

## Tests

La freeCodeCamp Test Suite est incluse. Dans la Live Demo, ouvrir le menu des tests, choisir **D3: Bar Chart**, puis cliquer sur **Run Tests**.

## Author

Nour Ben Mansour