[out:json][timeout:240];
// Named streets and roads, and tracks, in the frame (59.32,28.05,59.44,28.29): candidates for the roads of 1700.
(
  way["highway"]["name"](59.32,28.05,59.44,28.29);
  way["highway"="track"](59.32,28.05,59.44,28.29);
);
out geom;
