[out:json][timeout:240];
// Woods, scrub, grassland, heath, meadows, farmland and orchards in the frame (59.32,28.05,59.44,28.29).
(
  way["natural"~"wood|scrub|grassland|heath|bare_rock|sand"](59.32,28.05,59.44,28.29);
  relation["natural"~"wood|scrub|grassland|heath"](59.32,28.05,59.44,28.29);
  way["landuse"~"forest|meadow|farmland|orchard|grass|allotments|farmyard"](59.32,28.05,59.44,28.29);
  relation["landuse"~"forest|meadow|farmland|orchard|grass"](59.32,28.05,59.44,28.29);
);
out geom;
