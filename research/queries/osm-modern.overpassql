[out:json][timeout:240];
// Modern works to leave out of the relief in the frame (59.32,28.05,59.44,28.29): railways, main roads, embankments and
// cuttings, the reservoir dam and power stations, quarries, ash heaps and landfills, built-up land, industry.
(
  way["railway"~"rail|abandoned|disused|light_rail|tram|construction"](59.32,28.05,59.44,28.29);
  way["highway"~"motorway|trunk|primary|secondary|tertiary"](59.32,28.05,59.44,28.29);
  way["man_made"~"embankment|dyke|spoil_heap|dam|bridge"](59.32,28.05,59.44,28.29);
  way["embankment"="yes"](59.32,28.05,59.44,28.29);
  way["cutting"="yes"](59.32,28.05,59.44,28.29);
  nwr["power"~"plant|generator|substation"](59.32,28.05,59.44,28.29);
  way["landuse"~"quarry|landfill|industrial|railway|military|residential|garages|construction|brownfield|retail|commercial"](59.32,28.05,59.44,28.29);
  relation["landuse"~"quarry|landfill|industrial|railway|military|residential"](59.32,28.05,59.44,28.29);
  way["natural"="spoil_heap"](59.32,28.05,59.44,28.29);
  way["leisure"~"stadium|pitch|sports_centre|golf_course|park"](59.32,28.05,59.44,28.29);
  way["aeroway"](59.32,28.05,59.44,28.29);
);
out geom;
