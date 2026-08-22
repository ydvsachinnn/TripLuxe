const http = require('http');

class AIProvider {
  constructor() {
    this.ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434/api/generate';
    this.modelName = process.env.OLLAMA_MODEL || 'qwen2.5:latest';
  }

  async generateTripPlan(params, db) {
    // Attempt local Ollama API call first
    try {
      const prompt = `You are an expert AI travel architect. Generate a JSON trip itinerary for traveling from ${params.source} to ${params.destination} for ${params.days} days, ${params.guests} travelers with budget ₹${params.budget}. Output valid JSON only.`;
      
      const res = await this.callOllama(prompt);
      if (res && res.response) {
        try {
          const parsed = JSON.parse(res.response);
          return { source: 'Ollama-AI', data: parsed };
        } catch (e) {
          // JSON parsing failed, use rule engine fallback
        }
      }
    } catch (err) {
      console.log('Ollama AI offline or un-reachable. Utilizing Smart Rule Engine fallback.');
    }

    // Smart Rule Engine Fallback
    return {
      source: 'Smart-Rule-Engine',
      data: this.fallbackRuleEngine(params, db)
    };
  }

  callOllama(promptText) {
    return new Promise((resolve, reject) => {
      const data = JSON.stringify({
        model: this.modelName,
        prompt: promptText,
        stream: false
      });

      const req = http.request('http://localhost:11434/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data)
        },
        timeout: 3000
      }, res => {
        let body = '';
        res.on('data', chunk => body += chunk);
        res.on('end', () => {
          try {
            resolve(JSON.parse(body));
          } catch(e) { resolve(null); }
        });
      });

      req.on('error', err => reject(err));
      req.on('timeout', () => { req.destroy(); reject(new Error('Timeout')); });
      req.write(data);
      req.end();
    });
  }

  fallbackRuleEngine(params, db) {
    const destName = params.destination || 'Manali';
    const destObj = db.findOne('destinations', d => d.name.toLowerCase().includes(destName.toLowerCase())) || db.find('destinations')[0];
    const hotels = db.find('hotels', h => h.destinationId === destObj.id);
    const places = db.find('places', p => p.destinationId === destObj.id);
    const trains = db.find('trains', t => t.destination.toLowerCase().includes(destName.toLowerCase()) || t.destination === 'Chandigarh');
    const buses = db.find('buses', b => b.destination.toLowerCase().includes(destName.toLowerCase()));

    const days = parseInt(params.days) || 5;
    const guests = parseInt(params.guests) || 2;
    const budget = parseInt(params.budget) || 30000;

    // Build 3 Plans (Budget, Comfort, Premium)
    const baseHotelPrice = hotels.length > 0 ? hotels[0].pricePerNightINR : 3000;
    const baseTransPrice = buses.length > 0 ? buses[0].priceINR : 1200;

    const budgetEst = (baseTransPrice * guests * 2) + (baseHotelPrice * days) + (1000 * days * guests);
    const comfortEst = Math.round(budgetEst * 1.45);
    const premiumEst = Math.round(budgetEst * 2.3);

    // Build Daily Itinerary Timeline
    const itinerary = [];
    for (let i = 1; i <= days; i++) {
      if (i === 1) {
        itinerary.push({
          day: 1,
          title: `Departure from ${params.source || 'Delhi'} to ${destObj.name}`,
          activities: [
            { time: '08:00 AM', desc: `Board Volvo Sleeper / Train from ${params.source || 'Delhi'}`, costINR: baseTransPrice },
            { time: '07:30 PM', desc: `Check-in at ${hotels[0] ? hotels[0].name : 'Resort'}, Evening Walk at Mall Road`, costINR: 500 }
          ]
        });
      } else if (i === days) {
        itinerary.push({
          day: days,
          title: `Souvenir Shopping & Return Journey`,
          activities: [
            { time: '10:00 AM', desc: 'Hotel Check-out & local market souvenir shopping', costINR: 800 },
            { time: '04:00 PM', desc: `Board return transportation to ${params.source || 'Delhi'}`, costINR: baseTransPrice }
          ]
        });
      } else {
        const p = places[(i - 2) % (places.length || 1)] || { name: 'Local Scenic Sightseeing', rating: 4.8 };
        itinerary.push({
          day: i,
          title: `Excursion to ${p.name}`,
          activities: [
            { time: '09:30 AM', desc: `Visit ${p.name} for adventure activities and photography`, costINR: 1500 },
            { time: '01:30 PM', desc: 'Traditional local lunch at top-rated cafe', costINR: 600 },
            { time: '06:00 PM', desc: 'Relaxing hot spring bath or bonfire evening', costINR: 400 }
          ]
        });
      }
    }

    return {
      destination: destObj.name,
      totalBudgetINR: budget,
      guests,
      days,
      plans: {
        budget: { totalINR: budgetEst, label: 'Budget Plan' },
        comfort: { totalINR: comfortEst, label: 'Comfort Plan' },
        premium: { totalINR: premiumEst, label: 'Premium Plan' }
      },
      recommendedHotel: hotels[0] || null,
      recommendedTransport: buses[0] || trains[0] || null,
      itinerary
    };
  }
}

module.exports = new AIProvider();
