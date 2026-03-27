const MOTO_KNOWLEDGE = {
  bikes: [
    {
      id: "re-classic-350",
      name: "Royal Enfield Classic 350",
      image: "images/re_classic_350.png",
      keywords: ["re", "classic", "350", "bullet", "standard"],
      category: "Cruiser",
      specs: {
        engine: "349cc, Single cylinder, 4-stroke, Air-Oil Cooled",
        power: "20.2 bhp @ 6100 rpm",
        torque: "27 Nm @ 4000 rpm",
        mileage: "36.2 kmpl",
        topSpeed: "114 kmph",
        weight: "195 kg",
        seatHeight: "805 mm",
        tankCapacity: "13 Liters",
        price: "₹1.93 Lakh - ₹2.25 Lakh (Ex-Showroom, Chennai)"
      },
      description: "The Classic 350 is a timeless retro cruiser known for its distinct 'thump' and comfortable riding posture. Built on the J-platform, it offers a smoother ride than its predecessors while maintaining the iconic silhouette.",
      pros: ["Timeless design", "Extremely comfortable", "Solid build quality", "Great resale value"],
      cons: ["Heavyweight", "Not for high-speed cruising", "Lacks modern features like LED lighting in base variants"],
      colors: ["Halcyon Black", "Signals Marsh Grey", "Dark Gunmetal Grey", "Chrome Red"]
    },
    {
      id: "ktm-duke-390",
      name: "KTM Duke 390",
      image: "images/duke_390.png",
      keywords: ["ktm", "duke", "390", "pocket rocket", "orange"],
      category: "Naked Streetfighter",
      specs: {
        engine: "398.63cc, Single Cylinder, Liquid Cooled, DOHC",
        power: "46 PS @ 8500 rpm",
        torque: "39 Nm @ 6500 rpm",
        mileage: "28 kmpl",
        topSpeed: "170 kmph",
        weight: "168.3 kg",
        seatHeight: "800 mm",
        tankCapacity: "15 Liters",
        price: "₹3.14 Lakh (Ex-Showroom, Chennai)"
      },
      description: "The 2024 Duke 390 is a complete overhaul. It's lighter, more powerful, and packed with technology like Cornering ABS, Traction Control, and Launch Control. It's the ultimate machine for the urban jungle and twisty roads.",
      pros: ["Explosive performance", "Class-leading electronics", "Aggressive styling", "Lightweight agility"],
      cons: ["High maintenance cost", "Engine runs hot in traffic", "Firm seat"],
      colors: ["Electronic Orange", "Atlantic Blue"]
    },
    {
      id: "yamaha-r15-v4",
      name: "Yamaha R15 V4",
      image: "images/r15_v4.png",
      keywords: ["yamaha", "r15", "v4", "r15v4", "m", "supersport"],
      category: "Supersport",
      specs: {
        engine: "155cc, Liquid-cooled, 4-stroke, SOHC, 4-valve",
        power: "18.4 PS @ 10000 rpm",
        torque: "14.2 Nm @ 7500 rpm",
        mileage: "45 kmpl",
        topSpeed: "150 kmph",
        weight: "141 kg",
        seatHeight: "815 mm",
        tankCapacity: "11 Liters",
        price: "₹1.83 Lakh - ₹1.98 Lakh (Ex-Showroom, Chennai)"
      },
      description: "The R15 V4 brings DNA from the R1 to the entry-level segment. With Variable Valve Actuation (VVA) and Traction Control, it's the most sophisticated 155cc motorcycle in the world.",
      pros: ["VVA technology", "Exceptional handling", "Stunning looks", "Great fuel efficiency"],
      cons: ["Committed riding posture", "Expensive for its displacement", "Small pillion seat"],
      colors: ["Racing Blue", "Intensity White", "Dark Knight", "Metallic Red"]
    },

    {
      id: "bajaj-dominar-400",
      name: "Bajaj Dominar 400",
      keywords: ["bajaj", "dominar", "400", "domi", "tourer"],
      category: "Sports Tourer",
      specs: {
        engine: "373.3cc, Liquid Cooled, Triple Spark, DOHC",
        power: "40 PS @ 8800 rpm",
        torque: "35 Nm @ 6500 rpm",
        mileage: "27 kmpl",
        topSpeed: "155 kmph",
        weight: "193 kg",
        seatHeight: "800 mm",
        tankCapacity: "13 Liters",
        price: "₹2.32 Lakh (Ex-Showroom, Chennai)"
      },
      description: "Designed for 'Hyper-Touring', the Dominar 400 offers factory-fitted touring accessories like a tall visor, handguards, and a luggage rack. It's the best value-for-money tourer in India.",
      pros: ["VFM pricing", "Stable at high speeds", "Bright LED headlight", "Touring ready"],
      cons: ["Very heavy", "Low ground clearance", "High-speed vibrations"],
      colors: ["Aurora Green", "Charcoal Black"]
    },
    {
      id: "re-himalayan-450",
      name: "Royal Enfield Himalayan 450",
      keywords: ["re", "himalayan", "450", "adv", "offroad", "sherpa"],
      category: "Adventure Tourer",
      specs: {
        engine: "452cc, Sherpa Engine, Liquid Cooled, DOHC",
        power: "40.02 PS @ 8000 rpm",
        torque: "40 Nm @ 5500 rpm",
        mileage: "30 kmpl",
        topSpeed: "151 kmph",
        weight: "196 kg",
        seatHeight: "825 mm (Adjustable)",
        tankCapacity: "17 Liters",
        price: "₹2.85 Lakh - ₹2.98 Lakh (Ex-Showroom, Chennai)"
      },
      description: "The all-new Himalayan 450 features RE's first liquid-cooled engine. With long-travel suspension and 21-inch front wheels, it's built to conquer the toughest terrain on earth.",
      pros: ["Capable off-road", "Modern Sherpa engine", "Tripper Dash with Maps", "Great ergonomics"],
      cons: ["Heavy", "Tubed tires (in India)", "Engine lacks low-end grunt compared to the 411"],
      colors: ["Hanle Black", "Kamet White", "Slate Himalayan Salt", "Kaza Brown"]
    },
    {
      id: "kawasaki-ninja-zx10r",
      name: "Kawasaki Ninja ZX-10R",
      image: "images/superbikes.png",
      keywords: ["kawasaki", "ninja", "zx10r", "zx-10r", "superbike", "liter class"],
      category: "Superbike",
      specs: {
        engine: "998cc, Liquid-cooled, 4-stroke, In-Line Four",
        power: "203 PS @ 13200 rpm",
        torque: "114.9 Nm @ 11400 rpm",
        mileage: "12-15 kmpl",
        topSpeed: "299 kmph (limited)",
        weight: "207 kg",
        seatHeight: "835 mm",
        tankCapacity: "17 Liters",
        price: "₹16.79 Lakh (Ex-Showroom, Chennai)"
      },
      description: "The Ninja ZX-10R has proven its world-class potential with multiple WorldSBK titles. It features integrated winglets, an aerodynamic cowl, and a high-performance engine.",
      pros: ["Exceptional track performance", "Advanced electronics suite", "VFM in the liter-class segment"],
      cons: ["Extremely aggressive ergonomics", "Hot engine in city traffic", "Lacks some modern TFT bells and whistles of rivals"],
      colors: ["Lime Green", "Metallic Graphite Gray"]
    },
    {
      id: "ducati-panigale-v4",
      name: "Ducati Panigale V4",
      image: "images/superbikes.png",
      keywords: ["ducati", "panigale", "v4", "v4s", "red", "italian"],
      category: "Superbike",
      specs: {
        engine: "1103cc, Desmosedici Stradale 90° V4",
        power: "215.5 hp @ 13000 rpm",
        torque: "123.6 Nm @ 9500 rpm",
        mileage: "10-12 kmpl",
        topSpeed: "300+ kmph",
        weight: "198.5 kg",
        seatHeight: "850 mm",
        tankCapacity: "17 Liters",
        price: "₹27.41 Lakh (Ex-Showroom, Chennai)"
      },
      description: "A mechanical masterpiece from Bologna. The Panigale V4 is as close as you can get to a MotoGP bike for the road. It's beautiful, brutal, and technologically peerless.",
      pros: ["Italian masterpiece design", "Mind-bending performance", "State-of-the-art electronics"],
      cons: ["Exorbitant price", "Intense engine heat", "Very high maintenance cost"],
      colors: ["Ducati Red"]
    }
  ],
  faqs: [
    {
      id: "faq-superbikes",
      question: "superbikes",
      keywords: ["superbike", "high end", "fastest", "luxury"],
      answer: "Superbikes are the pinnacle of motorcycle engineering! In India, popular choices include the **Kawasaki Ninja ZX-10R** (best value) and the **Ducati Panigale V4** (pure exotic). These bikes require advanced riding skills and high maintenance. ![Superbikes](images/superbikes.png)"
    },
    {
      id: "faq-first-bike",
      question: "first bike",
      keywords: ["beginner", "first", "start", "suggest", "recommend"],
      answer: "For a beginner in Chennai, I recommend starting with a balanced 150-250cc bike. The **Yamaha MT-15** or **TVS Apache RTR 200 4V** are light, forgiving, and fun. If you like cruisers, the **Hunter 350** is the easiest RE to handle!"
    },
    {
      id: "faq-maintenance",
      question: "maintenance",
      keywords: ["service", "care", "oil", "chain", "cleaning"],
      answer: "Proper maintenance is key! \n1. **Chain care**: Clean and lube every 500km. \n2. **Oil**: Check levels every 1000km. \n3. **Tires**: Check pressure weekly (standard is 25-28 PSI front, 32-35 PSI back). \n4. **Service**: Don't skip the manufacturer's intervals (usually 5k or 10k km)."
    },
    {
      id: "faq-gear",
      question: "gear",
      keywords: ["safety", "helmet", "jacket", "gloves", "boots", "protection"],
      answer: "Dress for the slide, not the ride! \n- **Helmet**: ECE 22.06 or DOT certified (ISI is mandatory in India). \n- **Jacket**: Level 2 armor for back, shoulders, and elbows. \n- **Gloves**: Full gauntlet or short cuffs with palm sliders. \n- **Boots**: Ankle protection is a must."
    }
  ],
  comparisons: [
    {
      id: "comp-classic-himalayan",
      bikes: ["re-classic-350", "re-himalayan-450"],
      summary: "The **Classic 350** is for relaxed soulful rides and city commutes. The **Himalayan 450** is for adventure, touring, and broken roads. If you want comfort, go Classic. If you want capability, go Himalayan."
    }
  ]
};

if (typeof module !== 'undefined') {
  module.exports = MOTO_KNOWLEDGE;
}
