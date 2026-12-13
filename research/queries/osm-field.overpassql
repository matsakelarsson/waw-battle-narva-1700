[out:json][timeout:180];
// The fortresses of Narva and Ivangorod and everything with a historic, memorial, earthwork, barrier or
// ditch tag in the town and on the field west of it (59.33-59.43 N, 28.10-28.23 E), with geometry.
(
  nwr["historic"](59.33,28.10,59.43,28.23);
  nwr["memorial"](59.33,28.10,59.43,28.23);
  way["man_made"~"embankment|dyke"](59.33,28.10,59.43,28.23);
  way["barrier"~"ditch|city_wall|retaining_wall|wall"](59.35,28.17,59.39,28.23);
  way["waterway"="ditch"](59.33,28.10,59.43,28.23);
  way["natural"~"cliff|earth_bank|ridge"](59.33,28.10,59.43,28.23);
  nwr["name"~"[Bb]astion|бастион|[Rr]avelin|равелин|[Vv]allikraav"](59.35,28.17,59.39,28.23);
);
out geom;
