// Import OpenLayers classes (loaded from CDN in index.html)
const map = new ol.Map({
  target: 'map', // id of the div
  layers: [
    new ol.layer.Tile({
      source: new ol.source.OSM() // Free OpenStreetMap layer
    })
  ],
  view: new ol.View({
    center: ol.proj.fromLonLat([77.2090, 28.6139]), // New Delhi [lon, lat]
    zoom: 10
  })
});

// Example: Add a marker (train location)
const trainMarker = new ol.Feature({
  geometry: new ol.geom.Point(ol.proj.fromLonLat([77.2090, 28.6139]))
});

// Style for marker
trainMarker.setStyle(new ol.style.Style({
  image: new ol.style.Icon({
    anchor: [0.5, 1],
    src: 'https://cdn-icons-png.flaticon.com/512/61/61168.png', // free pin icon
    scale: 0.05
  })
}));

// Vector layer for markers
const vectorSource = new ol.source.Vector({
  features: [trainMarker]
});

const markerLayer = new ol.layer.Vector({
  source: vectorSource
});

// Add markers to the map
map.addLayer(markerLayer);
