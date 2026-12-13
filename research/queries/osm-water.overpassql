[out:json][timeout:240];
// Rivers, streams, ditches, canals, water bodies, the reservoir, dams, weirs, waterfalls and wetlands in the
// frame (59.32,28.05,59.44,28.29).
(
  way["waterway"](59.32,28.05,59.44,28.29);
  relation["waterway"](59.32,28.05,59.44,28.29);
  way["natural"~"water|wetland|bay|coastline"](59.32,28.05,59.44,28.29);
  relation["natural"~"water|wetland"](59.32,28.05,59.44,28.29);
  way["landuse"~"reservoir|basin"](59.32,28.05,59.44,28.29);
  way["water"](59.32,28.05,59.44,28.29);
  nwr["man_made"="dam"](59.32,28.05,59.44,28.29);
  nwr["waterway"~"dam|weir|waterfall"](59.32,28.05,59.44,28.29);
);
out geom;
