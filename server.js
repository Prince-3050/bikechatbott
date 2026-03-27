const http = require('http');
const fs = require('fs');
const path = require('path');
const KNOWLEDGE = require('./knowledge');

const PORT = 3003;
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};

class MotoAgent {
  constructor(knowledge) {
    this.knowledge = knowledge;
    this.sessions = new Map();
  }

  getSession(id) {
    if (!this.sessions.has(id)) {
      this.sessions.set(id, { lastBikeId: null });
    }
    return this.sessions.get(id);
  }

  clearSession(id) {
    this.sessions.delete(id);
  }

  process(message, sessionId) {
    const query = message.toLowerCase();
    const session = this.getSession(sessionId);

    if (query === 'clear' || query === 'reset') {
      this.clearSession(sessionId);
      return { reply: "Context cleared. How can I help you today? 🏍️" };
    }

    if (query.includes('vs') || query.includes('compare')) {
      return { reply: this.handleComparison(query) };
    }

    const intents = {
      specs: ['spec', 'engine', 'power', 'torque', 'weight', 'height', 'top speed', 'tank'],
      price: ['price', 'cost', 'how much', 'emi', 'showroom'],
      colors: ['color', 'shade', 'look', 'paint'],
      prosCons: ['pros', 'cons', 'good', 'bad', 'review', 'think', 'opinion']
    };

    let detectedIntent = null;
    for (const [intent, keywords] of Object.entries(intents)) {
      if (keywords.some(kw => query.includes(kw))) {
        detectedIntent = intent;
        break;
      }
    }

    let bestBike = null;
    let maxScore = 0;

    for (const bike of this.knowledge.bikes) {
      let score = 0;
      if (query.includes(bike.id)) score += 100;
      if (query.includes(bike.name.toLowerCase())) score += 80;
      bike.keywords.forEach(kw => {
        if (query.includes(kw)) score += 20;
      });

      if (score > maxScore) {
        maxScore = score;
        bestBike = bike;
      }
    }

    if (maxScore < 20 && session.lastBikeId) {
      bestBike = this.knowledge.bikes.find(b => b.id === session.lastBikeId);
    }

    if (bestBike) {
      session.lastBikeId = bestBike.id;
      let reply = "";
      
      switch (detectedIntent) {
        case 'specs': reply = this.formatSpecs(bestBike); break;
        case 'price': reply = `The **${bestBike.name}** is priced at **${bestBike.specs.price}**. (Ex-Showroom, Chennai). 🏍️`; break;
        case 'colors': reply = `The **${bestBike.name}** is available in: \n- ${bestBike.colors.join('\n- ')}`; break;
        case 'prosCons': reply = `**${bestBike.name} Analysis:**\n\n**PROS:**\n- ${bestBike.pros.join('\n- ')}\n\n**CONS:**\n- ${bestBike.cons.join('\n- ')}`; break;
        default: reply = this.formatFullBike(bestBike);
      }
      return { reply, image: bestBike.image };
    }

    for (const faq of this.knowledge.faqs) {
      if (faq.keywords.some(kw => query.includes(kw))) {
        return { reply: faq.answer };
      }
    }

    return { reply: "I couldn't quite match that to my bike database. Try asking about **Superbikes**, **Royal Enfield**, or **KTM**! 🏍️" };
  }


  handleComparison(query) {
    const mentionedBikes = this.knowledge.bikes.filter(bike => 
      query.includes(bike.name.toLowerCase()) || bike.keywords.some(kw => query.includes(kw))
    );

    if (mentionedBikes.length >= 2) {
      const b1 = mentionedBikes[0];
      const b2 = mentionedBikes[1];
      return `### Comparison: ${b1.name} vs ${b2.name}\n\n| Feature | ${b1.name} | ${b2.name} |\n| :--- | :--- | :--- |\n| **Engine** | ${b1.specs.engine} | ${b2.specs.engine} |\n| **Power** | ${b1.specs.power} | ${b2.specs.power} |\n| **Torque** | ${b1.specs.torque} | ${b2.specs.torque} |\n| **Weight** | ${b1.specs.weight} | ${b2.specs.weight} |\n| **Price** | ${b1.specs.price.split('(')[0]} | ${b2.specs.price.split('(')[0]} |\n\n**Verdict:** ${b1.name} is better for ${b1.category} duties, while ${b2.name} excels as a ${b2.category}.`;
    }

    const manualComp = this.knowledge.comparisons.find(c => 
      c.bikes.some(bId => query.includes(bId.split('-')[1]))
    );
    if (manualComp) return manualComp.summary;

    return "I can compare any two bikes in my database! Just ask something like 'Classic 350 vs Duke 390'.";
  }

  formatFullBike(bike) {
    return `### ${bike.name}\n\n${bike.description}\n\n**Quick Stats:**\n- **Engine:** ${bike.specs.engine}\n- **Power:** ${bike.specs.power}\n- **Price:** ${bike.specs.price}\n\nYou can ask me for **detailed specs**, **available colors**, or its **pros and cons**! 🏍️`;
  }

  formatSpecs(bike) {
    return `### ${bike.name} - Specifications\n\n- **Engine:** ${bike.specs.engine}\n- **Max Power:** ${bike.specs.power}\n- **Max Torque:** ${bike.specs.torque}\n- **Mileage:** ${bike.specs.mileage}\n- **Top Speed:** ${bike.specs.topSpeed}\n- **Kerb Weight:** ${bike.specs.weight}\n- **Seat Height:** ${bike.specs.seatHeight}\n- **Fuel Tank:** ${bike.specs.tankCapacity}`;
  }
}

const agent = new MotoAgent(KNOWLEDGE);

const server = http.createServer((req, res) => {
  if (req.url === '/api/chat' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const { messages, sessionId } = JSON.parse(body);
        const lastMsg = messages[messages.length - 1].content;
        const result = agent.process(lastMsg, sessionId || 'default');

        setTimeout(() => {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(result));
        }, 500);
      } catch (e) {
        res.writeHead(400); res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
  } else {
    let fileUrl = req.url === '/' ? 'index.html' : req.url;
    let filePath = path.join(__dirname, fileUrl);
    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(err.code === 'ENOENT' ? 404 : 500);
        res.end(err.code === 'ENOENT' ? '404' : '500');
      } else {
        res.writeHead(200, { 'Content-Type': MIME_TYPES[path.extname(filePath)] || 'text/plain' });
        res.end(content, 'utf-8');
      }
    });
  }
});

server.listen(PORT, () => console.log(`MotoAgent PRO listening at http://localhost:${PORT}`));



