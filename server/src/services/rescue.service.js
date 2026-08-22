class RescueService {
  findAlternatives(params, db) {
    const source = params.source || 'Delhi';
    const destination = params.destination || 'Manali';

    // Query DB for available options
    const buses = db.find('buses', b => b.source.toLowerCase() === source.toLowerCase() && b.destination.toLowerCase() === destination.toLowerCase());
    const trainsToChd = db.find('trains', t => t.source.toLowerCase() === source.toLowerCase() && t.destination.toLowerCase() === 'chandigarh');
    const cabsFromChd = db.find('cabs', c => c.source.toLowerCase() === 'chandigarh' && c.destination.toLowerCase() === destination.toLowerCase());
    const rentalCars = db.find('vehicles', v => v.type === 'CAR');
    const rentalBikes = db.find('vehicles', v => v.type === 'BIKE');

    const alternatives = [];

    // Alternative 1: Direct Volvo Bus
    if (buses.length > 0) {
      const b = buses[0];
      alternatives.push({
        id: 'alt-bus',
        badge: '💰 Cheapest',
        type: 'BUS',
        title: `Direct Bus: ${b.operator}`,
        priceINR: b.priceINR,
        duration: b.duration,
        durationMinutes: 690,
        comfortRating: 4.6,
        description: `${b.busType} with sleeper berths, USB charging & blankets.`,
        action: 'Book Bus'
      });
    }

    // Alternative 2: Train + Cab (Vande Bharat to Chandigarh + SUV Cab)
    if (trainsToChd.length > 0 && cabsFromChd.length > 0) {
      const trn = trainsToChd[0];
      const cab = cabsFromChd[0];
      const totalCost = trn.fareINR + cab.priceINR;
      alternatives.push({
        id: 'alt-train-cab',
        badge: '🥇 Best Overall',
        type: 'TRAIN_CAB',
        title: `Multi-Modal: ${trn.trainName} + ${cab.vehicleType}`,
        priceINR: totalCost,
        duration: '9h 20m',
        durationMinutes: 560,
        comfortRating: 4.9,
        description: `Express Vande Bharat train to Chandigarh (3h) followed by private SUV cab to ${destination}.`,
        action: 'Book Combination'
      });
    }

    // Alternative 3: Flight + Cab
    alternatives.push({
      id: 'alt-flight-cab',
      badge: '⚡ Fastest',
      type: 'FLIGHT_CAB',
      title: 'Flight to Bhuntar (Kullu) + Taxi',
      priceINR: 6800,
      duration: '4h 10m',
      durationMinutes: 250,
      comfortRating: 4.8,
      description: '1h 15m flight to Kullu-Bhuntar airport + 1h taxi drive directly to your hotel.',
      action: 'Book Flight Combo'
    });

    // Alternative 4: Rental Car (Self Drive)
    if (rentalCars.length > 0) {
      const car = rentalCars[0];
      alternatives.push({
        id: 'alt-self-drive',
        badge: '🚗 Flexible Self Drive',
        type: 'CAR_RENTAL',
        title: `Self Drive SUV: ${car.model}`,
        priceINR: car.pricePerDayINR,
        duration: '10h 00m',
        durationMinutes: 600,
        comfortRating: 4.7,
        description: `${car.model} 4x4 with full fuel policy and unlimited KMs.`,
        action: 'Rent Car'
      });
    }

    // Alternative 5: Himalayan Bike Rental
    if (rentalBikes.length > 0) {
      const bike = rentalBikes[0];
      alternatives.push({
        id: 'alt-bike',
        badge: '🏍️ Biker Special',
        type: 'BIKE_RENTAL',
        title: `Bike Rental: ${bike.model}`,
        priceINR: bike.pricePerDayINR,
        duration: '11h 00m',
        durationMinutes: 660,
        comfortRating: 4.4,
        description: `High performance ${bike.brand} ${bike.model} for mountain road enthusiasts.`,
        action: 'Rent Bike'
      });
    }

    // Compute Composite Alternative Score
    alternatives.forEach(alt => {
      const priceScore = Math.max(0, 100 - (alt.priceINR / 100));
      const durationScore = Math.max(0, 100 - (alt.durationMinutes / 10));
      const comfortScore = alt.comfortRating * 20;
      alt.rescueScore = Math.round((priceScore * 0.4) + (durationScore * 0.3) + (comfortScore * 0.3));
    });

    // Sort by rescue score
    alternatives.sort((a, b) => b.rescueScore - a.rescueScore);

    return {
      alert: `🚨 Preferred Direct Train from ${source} to ${destination} is currently SOLD OUT.`,
      rescueMessage: 'Our AI Smart Rescue Engine computed 5 multi-modal travel routes based on price, speed, and comfort:',
      alternatives
    };
  }
}

module.exports = new RescueService();
