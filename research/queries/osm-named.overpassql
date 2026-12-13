[out:json][timeout:180];
// Named places, heights, churches, monuments, historic sites and protected areas round Narva and Ivangorod
// (59.30-59.45 N, 28.03-28.31 E).
(
  nwr["place"](59.30,28.03,59.45,28.31);
  nwr["natural"~"peak|hill|ridge|valley|wood|wetland|cliff|island|islet"]["name"](59.30,28.03,59.45,28.31);
  nwr["place"~"island|islet"](59.30,28.03,59.45,28.31);
  nwr["historic"](59.30,28.03,59.45,28.31);
  nwr["memorial"](59.30,28.03,59.45,28.31);
  nwr["tourism"~"museum|attraction|viewpoint"](59.30,28.03,59.45,28.31);
  nwr["amenity"="place_of_worship"](59.30,28.03,59.45,28.31);
  nwr["landuse"="cemetery"]["name"](59.30,28.03,59.45,28.31);
  nwr["amenity"="grave_yard"](59.30,28.03,59.45,28.31);
  nwr["boundary"="protected_area"](59.30,28.03,59.45,28.31);
  nwr["leisure"="nature_reserve"](59.30,28.03,59.45,28.31);
  nwr["waterway"="waterfall"](59.30,28.03,59.45,28.31);
);
out tags center;
