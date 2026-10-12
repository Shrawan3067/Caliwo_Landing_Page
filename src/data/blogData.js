export const blogCategories = ['All', 'Technology', 'Nutrition', 'Wellness', 'Habits'];

export const blogPosts = [
  {
    id: 1,
    slug: 'science-of-ai-food-recognition',
    tag: 'Technology',
    title: 'The Science of AI Food Recognition: How Computer Vision Decodes Your Plate',
    excerpt: 'Explore how state-of-the-art neural networks analyze multi-ingredient dishes, calculate exact volumes, and estimate micro/macronutrient values in under 2 seconds.',
    readTime: '5 min read',
    audioTime: '4 min listen',
    date: 'Aug 10, 2026',
    author: {
      name: 'Dr. Elena Rostova',
      role: 'Head of AI & Vision Research',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    },
    coverGradient: 'linear-gradient(135deg, #FF5E00 0%, #FF8533 100%)',
    keyTakeaways: [
      'Multi-spectral computer vision segments complex mixed meals into individual ingredient matrices.',
      'Depth estimation algorithms calculate portion volumetric size with over 94% spatial accuracy.',
      'Continuous user feedback loops refine nutritional confidence scores for regional cuisines.'
    ],
    content: `
      <p>Counting calories used to require tedious manual logging, guessing portion weights, and searching cumbersome databases. Today, computer vision algorithms trained on millions of annotated food images can analyze a complex meal in under two seconds.</p>
      
      <h3>How Convolutional Neural Networks Identify Food Items</h3>
      <p>When you snap a photo of your lunch bowl, Caliwo's computer vision engine instantly passes the image through deep Convolutional Neural Networks (CNNs). The model breaks down the visual pixels into hierarchical features—detecting boundaries, surface textures, colors, and spatial arrangements.</p>
      <p>Whether it is distinguishing quinoa from couscous, or identifying hidden olive oil drizzles from light glares, our proprietary segmentation model isolates each component into an independent visual mask.</p>

      <blockquote>"By combining spatial depth models with multi-label classification, AI transforms unstructured photo data into precise macronutrient vectors."</blockquote>

      <h3>3D Volumetric Estimation via Smartphone Lenses</h3>
      <p>Visual identification is only half the battle; portion size dictates calorie count. Caliwo uses single-image depth mapping to construct a 3D mesh model of your food plate, referencing ambient lighting and relative scaling against known plate dimensions.</p>

      <h3>Continuous Learning & Localized Cuisines</h3>
      <p>Nutrition varies dramatically by region and cooking technique. Our neural network updates continuously through privacy-preserved user confirmations, ensuring that regional spices, home-cooked stews, and fusion dishes receive increasingly tailored nutrient breakdowns over time.</p>
    `
  },
  {
    id: 2,
    slug: 'habits-of-consistently-healthy-people',
    tag: 'Habits',
    title: '5 Sustainable Micro-Habits of Consistently Healthy People',
    excerpt: 'Fad diets fail because they demand massive willpower. Discover how daily micro-habits anchor long-term physiological transformation without burnout.',
    readTime: '4 min read',
    audioTime: '3 min listen',
    date: 'Aug 08, 2026',
    author: {
      name: 'Marcus Vance',
      role: 'Behavioral Health Coach',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    coverGradient: 'linear-gradient(135deg, #FF701A 0%, #FFA066 100%)',
    keyTakeaways: [
      'Prioritizing 30g of protein in the first meal stabilizes ghrelin and stops afternoon cravings.',
      'Habit stacking combines new health actions with existing daily routines.',
      'Hydration tracking acts as a baseline metric for cognitive alertness and digestive health.'
    ],
    content: `
      <p>True health transformations rarely happen through drastic overnight overhauls. Behavioral science proves that individuals who maintain vibrant energy and optimal body composition focus on small, repeatable micro-habits.</p>

      <h3>1. The 30-Minute Morning Protein Window</h3>
      <p>Consuming 25–35 grams of high-quality protein within an hour of waking stabilizes blood glucose levels and suppresses the hunger hormone ghrelin. This single change eliminates mid-afternoon energy crashes and sugar cravings.</p>

      <h3>2. Habit Stacking with Daily Anchors</h3>
      <p>Attach a new healthy action to a habit you already perform without thinking. For example: while your morning coffee brews, drink a full glass of water with electrolytes and take a 2-minute stretch break.</p>

      <blockquote>"Success is the product of daily habits—not once-in-a-lifetime transformations."</blockquote>

      <h3>3. The 80% Full Rule (Hara Hachi Bu)</h3>
      <p>Originating from Okinawa—one of the world's longest-living populations—this practice encourages stopping your meal when you feel 80% satisfied. Because stomach satiety signals take 15 to 20 minutes to reach the brain, this prevents overeating.</p>

      <h3>4. Consistent Sleep-Wake Windows</h3>
      <p>Your metabolic hormones are directly tied to your circadian rhythm. Going to bed and waking up within the same 30-minute window daily regulates cortisol and optimizes metabolic recovery.</p>

      <h3>5. Tracking Consistency Over Perfection</h3>
      <p>Logging your meals consistently—even on indulgence days—gives your AI coach the baseline data needed to suggest smart, guilt-free adjustments for subsequent meals.</p>
    `
  },
  {
    id: 3,
    slug: 'mastering-macro-distribution-demystified',
    tag: 'Nutrition',
    title: 'Mastering Macro Distribution: Protein, Carbs, and Healthy Fats Demystified',
    excerpt: 'Understand how tailoring your macronutrient ratios to your unique metabolic profile accelerates fat loss, muscle retention, and daily mental clarity.',
    readTime: '6 min read',
    audioTime: '5 min listen',
    date: 'Aug 05, 2026',
    author: {
      name: 'Sarah Chen, MS, RD',
      role: 'Lead Sports Clinical Nutritionist',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80'
    },
    coverGradient: 'linear-gradient(135deg, #E05300 0%, #FF8533 100%)',
    keyTakeaways: [
      'Protein supports thermogenesis and preserves lean muscle mass during caloric deficits.',
      'Complex carbohydrates supply sustained glycogen replenishment for mental and physical exertion.',
      'Essential fatty acids are foundational for hormone synthesis and cell membrane integrity.'
    ],
    content: `
      <p>Not all calories are created equal. While energy balance dictates overall weight changes, your macronutrient distribution (protein, carbohydrates, and fats) governs body composition, metabolic rate, and cognitive performance.</p>

      <h3>Protein: The Anabolic & Thermic Powerhouse</h3>
      <p>Protein has the highest Thermic Effect of Food (TEF)—your body burns roughly 20-30% of the calories in protein just digesting and metabolizing it. Aim for 1.6 to 2.2 grams per kilogram of body weight depending on activity level.</p>

      <h3>Carbohydrates: Fueling High Performance</h3>
      <p>Carbohydrates are your brain and muscles' primary energy fuel. Focus on complex, slow-digesting sources like sweet potatoes, oats, quinoa, and berries that release glucose steadily without spiking insulin levels.</p>

      <blockquote>"Balancing macros removes the guesswork from healthy eating, transforming meals into targeted metabolic fuel."</blockquote>

      <h3>Healthy Fats: Essential Hormone Foundations</h3>
      <p>Fats are essential for hormone production (including testosterone and estrogen) and lipid-soluble vitamin absorption (A, D, E, K). Prioritize monounsaturated fats from avocados, extra virgin olive oil, wild-caught salmon, and raw almonds.</p>

      <h3>Personalizing Your Macro Ratios with Caliwo</h3>
      <p>Caliwo's AI engine automatically recalculates your ideal daily macro breakdown based on your real-time workout data, sleep scores, and health goals.</p>
    `
  },
  {
    id: 4,
    slug: 'circadian-rhythm-meal-timing-energy',
    tag: 'Wellness',
    title: 'How Circadian Rhythm and Meal Timing Impact Your Daily Energy Levels',
    excerpt: 'Chrononutrition reveals that WHEN you eat is just as vital as WHAT you eat. Discover how aligning food intake with circadian biology optimizes digestion and metabolic health.',
    readTime: '5 min read',
    audioTime: '4 min listen',
    date: 'Aug 02, 2026',
    author: {
      name: 'Dr. Aris Thorne',
      role: 'Chronobiology & Endocrinology Specialist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    coverGradient: 'linear-gradient(135deg, #FF5E00 0%, #D95000 100%)',
    keyTakeaways: [
      'Insulin sensitivity naturally peaks during the morning and declines in the late evening.',
      'Eating heavy meals late at night disrupts sleep architecture and core body temperature reduction.',
      'Time-restricted feeding within a 10-hour window supports cellular autophagy.'
    ],
    content: `
      <p>Every tissue and organ in your body operates on an internal 24-hour biological clock known as the circadian rhythm. Emerging research in chrononutrition demonstrates that eating out of sync with these peripheral clocks impairs metabolic efficiency.</p>

      <h3>The Morning Insulin Advantage</h3>
      <p>Pancreatic beta-cells and skeletal muscle cells are significantly more sensitive to insulin during the early hours of the day. Consuming your main carbohydrate allocation earlier allows your body to efficiently deposit glucose into glycogen stores rather than storing it as adipose tissue.</p>

      <h3>Why Late-Night Dining Disrupts Sleep Architecture</h3>
      <p>Eating within 2 to 3 hours of sleep forces your digestive tract to work at peak metabolism when it should be powering down. This elevates core body temperature, inhibits natural melatonin secretion, and reduces deep restorative REM sleep cycles.</p>

      <blockquote>"Aligning your eating pattern with natural sunlight cycles is one of the most effective ways to boost biological longevity."</blockquote>

      <h3>Implementing a 10-Hour Eating Window</h3>
      <p>You don't need extreme fasting protocols. Simply restricting all calorie consumption to a consistent 10-hour window (e.g., 8:00 AM to 6:00 PM) grants your body 14 hours of digestive rest, stimulating cellular maintenance and autophagy.</p>
    `
  },
  {
    id: 5,
    slug: 'demystifying-ultra-processed-foods-ai',
    tag: 'Technology',
    title: 'Demystifying Ultra-Processed Foods: How AI Helps You Spot Hidden Additives',
    excerpt: 'Hidden sugars, synthetic emulsifiers, and artificial preservatives mask themselves behind healthy package claims. Learn how instant ingredient label scanning reveals the truth.',
    readTime: '5 min read',
    audioTime: '4 min listen',
    date: 'Jul 29, 2026',
    author: {
      name: 'Dr. Elena Rostova',
      role: 'Head of AI & Vision Research',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    },
    coverGradient: 'linear-gradient(135deg, #FF8533 0%, #E05300 100%)',
    keyTakeaways: [
      'Ultra-processed foods often contain over 6 different disguised names for refined sugars.',
      'AI OCR scanning reads long ingredient lists and flags gut-disrupting emulsifiers instantly.',
      'Whole-food score algorithms empower shoppers to make smarter grocery choices effortlessly.'
    ],
    content: `
      <p>Marketing terms like "All Natural", "Gluten-Free", or "Made with Real Fruit" can be deceptively misleading. Many commercial items marketed as health foods are heavily processed and packed with synthetic additives.</p>

      <h3>The 60+ Aliases of Added Sugar</h3>
      <p>Food manufacturers frequently use multiple sub-types of sugar—such as maltodextrin, high-fructose corn syrup, rice syrup, dextrose, and evaporated cane juice—so that sugar doesn't appear as the top ingredient listed on the package label.</p>

      <h3>OCR Optical Ingredient Scanning</h3>
      <p>Caliwo's Barcode & Label Scanner uses Optical Character Recognition (OCR) coupled with an extensive scientific chemical database. In a fraction of a second, it scans ingredient lists, highlights hyper-processed additives, and assigns an objective Processing Score from 1 to 100.</p>

      <blockquote>"Transparency in food labeling empowers consumers to reclaim control over their long-term cellular health."</blockquote>

      <h3>Protecting Microbiome Health</h3>
      <p>Common emulsifiers (like carboxymethylcellulose and polysorbate-80) can erode the gut mucous layer, promoting systemic low-grade inflammation. AI ingredient insights help you pick cleaner alternatives effortlessly.</p>
    `
  },
  {
    id: 6,
    slug: 'mind-gut-connection-diet-mental-focus',
    tag: 'Wellness',
    title: 'The Mind-Gut Connection: How Your Diet Directly Influences Mental Focus',
    excerpt: 'Over 90% of your body\'s serotonin is produced in your gut. Discover how gut-friendly prebiotic foods enhance mood, reduce brain fog, and elevate daily productivity.',
    readTime: '6 min read',
    audioTime: '5 min listen',
    date: 'Jul 25, 2026',
    author: {
      name: 'Sarah Chen, MS, RD',
      role: 'Lead Sports Clinical Nutritionist',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80'
    },
    coverGradient: 'linear-gradient(135deg, #FF701A 0%, #FF5E00 100%)',
    keyTakeaways: [
      'The Vagus nerve forms a direct bidirectional communication superhighway between gut and brain.',
      'Dietary fiber feeds beneficial short-chain fatty acid (SCFA) producing gut microbes.',
      'Fermented foods increase microbiome diversity, mitigating stress-induced anxiety.'
    ],
    content: `
      <p>Ever felt "butterflies" in your stomach before a big presentation? That is your enteric nervous system at work. Dubbed the "second brain", your gastrointestinal tract communicates directly with your central nervous system via the vagus nerve.</p>

      <h3>The Neurotransmitter Factory in Your Digestive Tract</h3>
      <p>Remarkably, nearly 90% of the body's serotonin—the neurotransmitter responsible for mood stability, sleep quality, and emotional regulation—is synthesized by gut microbes inside the gastrointestinal mucosa.</p>

      <h3>Prebiotics, Probiotics, and Short-Chain Fatty Acids</h3>
      <p>When gut bacteria ferment dietary fibers from foods like garlic, onions, chicory root, and leafy greens, they yield Short-Chain Fatty Acids (SCFAs) like butyrate. Butyrate repairs the blood-brain barrier and stimulates Brain-Derived Neurotrophic Factor (BDNF), enhancing neuroplasticity and memory retention.</p>

      <blockquote>"Feeding your gut microbiome is the single most accessible mental performance hack available today."</blockquote>

      <h3>Caliwo's Micro-Nutrient Gut Diversity Score</h3>
      <p>Caliwo tracks your weekly variety of plant-based foods, encouraging you to reach the scientific benchmark of 30 unique plant foods per week for optimal gut diversity and peak mental clarity.</p>
    `
  }
];
