
// URL des données
const url = "https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json";

// Chargement des données avec D3
d3.json(url).then(data => {

  const dataset = data.data;

  // Dimensions du graphique
  const w = 960;
  const h = 520;

  const margin = {
    top: 40,
    right: 30,
    bottom: 60,
    left: 90
  };

  const innerWidth = w - margin.left - margin.right;
  const innerHeight = h - margin.top - margin.bottom;

  // Création du SVG
  const svg = d3.select("#chart")
    .append("svg")
    .attr("width", w)
    .attr("height", h);

  // Groupe principal
  const chart = svg.append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

  // 1. ÉCHELLE X : LES DATES

  const firstDate = new Date(dataset[0][0]);
  const lastDate = new Date(dataset[dataset.length - 1][0]);

  const xScale = d3.scaleTime()
    .domain([
      firstDate,
      d3.timeMonth.offset(lastDate, 3)
    ])
    .range([0, innerWidth]);

  
  // 2. ÉCHELLE Y : LE PIB


  const yScale = d3.scaleLinear()
    .domain([
      0,
      d3.max(dataset, d => d[1])
    ])
    .range([innerHeight, 0]);

 
  // 3. AXE X


  const xAxis = d3.axisBottom(xScale)
    .ticks(d3.timeYear.every(5))
    .tickFormat(d3.timeFormat("%Y"));

  chart.append("g")
    .attr("id", "x-axis")
    .attr("transform", `translate(0, ${innerHeight})`)
    .call(xAxis);

  // Label axe X
  svg.append("text")
    .attr("class", "axis-label")
    .attr("x", margin.left + innerWidth / 2)
    .attr("y", h - 10)
    .attr("text-anchor", "middle")
    .text("Année");

 
  // 4. AXE Y
  

  const yAxis = d3.axisLeft(yScale)
    .ticks(10);

  chart.append("g")
    .attr("id", "y-axis")
    .call(yAxis);

  // Label axe Y
  svg.append("text")
    .attr("class", "axis-label")
    .attr("transform", "rotate(-90)")
    .attr("x", -(margin.top + innerHeight / 2))
    .attr("y", 25)
    .attr("text-anchor", "middle")
    .text("PIB (milliards de dollars)");

 
  // 5. TOOLTIP
  

  const tooltip = d3.select("body")
    .append("div")
    .attr("id", "tooltip")
    .style("opacity", 0)
    .style("position", "absolute")
    .style("background", "#263445")
    .style("color", "white")
    .style("padding", "10px")
    .style("border-radius", "6px")
    .style("pointer-events", "none")
    .style("z-index", 100);

  // 6. CRÉATION DES BARRES
  

  chart.selectAll("rect")
    .data(dataset)
    .enter()
    .append("rect")

    // Ajouter une classe aux barres
    .attr("class", "bar")

    // Attributs obligatoires freeCodeCamp
    .attr("data-date", d => d[0])
    .attr("data-gdp", d => d[1])

    // Position horizontale
    .attr("x", d => xScale(new Date(d[0])))

    // Position verticale
    .attr("y", d => yScale(d[1]))

    // Largeur des barres
    .attr("width", innerWidth / dataset.length)

    // Hauteur dynamique
    .attr("height", d => innerHeight - yScale(d[1]))

    // Style des barres
    .style("fill", "#2f6fb0")

    
    // 7. INTERACTIONS : TOOLTIP
    

   
.on("mouseover", function(event, d) {

  // Changer la couleur de la barre
  d3.select(this)
    .style("fill", "orange");

  // Afficher le tooltip
  tooltip
    .attr("data-date", d[0])
    .style("opacity", 1)
    .text("Date: " + d[0] + " | GDP: " + d[1] + " Billion Dollars");

})

.on("mousemove", function(event) {

  tooltip
    .style("left", (event.pageX + 10) + "px")
    .style("top", (event.pageY - 30) + "px");

})

.on("mouseout", function() {

  // Restaurer la couleur initiale
  d3.select(this)
    .style("fill", "#2f6fb0");

  // Cacher le tooltip
  tooltip
    .style("opacity", 0);

});


});
