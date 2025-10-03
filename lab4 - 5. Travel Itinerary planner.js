
let itinerary = [
  { destination: "japan", duration: 10, cost: 1500, type: "cultural" },
  { destination: "Switzerland", duration: 7, cost: 2500, type: "adventure" },
  { destination: "Thailand", duration: 5, cost: 800, type: "leisure" },
  { destination: "Italy", duration: 12, cost: 2000, type: "cultural" }
];


function totalCost(trips) {
  return trips.reduce((sum, trip) => sum + trip.cost, 0);
}


function filterByType(trips, tripType) {
  return trips.filter(trip => trip.type === tripType);
}


function longestTrip(trips) {
  return trips.reduce((longest, trip) =>
    trip.duration > longest.duration ? trip : longest
  );
}


function groupByCost(trips) {
  let grouped = { budget: [], midrange: [], luxury: [] };

  trips.forEach(trip => {
    if (trip.cost < 1000) {
      grouped.budget.push(trip);
    } else if (trip.cost <= 2000) {
      grouped.midrange.push(trip);
    } else {
      grouped.luxury.push(trip);
    }
  });

  return grouped;
}


function fetchSuggestedTrips() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { destination: "Bali", duration: 6, cost: 900, type: "leisure" },
        { destination: "Peru", duration: 8, cost: 1800, type: "adventure" }
      ]);
    }, 2000); 
  });
}

async function addSuggestedTrips(trips) {
  const suggestions = await fetchSuggestedTrips();
  return trips.concat(suggestions);
}


console.log("Total cost:", totalCost(itinerary));
console.log("Adventure trips:", filterByType(itinerary, "adventure"));
console.log("Longest trip:", longestTrip(itinerary));
console.log("Trips grouped by cost:", groupByCost(itinerary));


addSuggestedTrips(itinerary).then(updatedItinerary => {
  console.log("Updated Itinerary:", updatedItinerary);
});
