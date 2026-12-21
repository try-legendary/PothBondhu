// For GitHub Pages only. The Java app uses the HTTP endpoints instead.
function previewData(url) {
  if (url === "/roads") return demoRoads.join("\n");
  const query = new URL(url, location.href).searchParams;
  const blocked = new Set(query.get("closed").split(",").filter(Boolean).map(Number));
  const available = demoTrips.filter(trip => {
    const path = trip.slice(2);
    if (path[0] !== query.get("from") || path.at(-1) !== query.get("to")) return false;
    for (const index of blocked) {
      const [a, b] = demoRoads[index];
      if (path.includes(a) && path.includes(b) && Math.abs(path.indexOf(a) - path.indexOf(b)) === 1) {
        return false;
      }
    }
    return true;
  });
  const first = query.get("sort") === "fare" ? 1 : 0;
  available.sort((a,b) => a[first] - b[first] || a[1-first] - b[1-first]);
  return available.slice(0, 3).join("\n");
}
