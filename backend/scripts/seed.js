const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const { connectDB } = require('../src/db');
const Category = require('../src/models/Category');
const Tag = require('../src/models/Tag');
const Prompt = require('../src/models/Prompt');
const Collection = require('../src/models/Collection');

async function main() {
  console.log('Seeding PromptVault MongoDB...');

  await connectDB();

  await Collection.deleteMany({});
  await Prompt.deleteMany({});

  const categories = [
    'Portrait Photography', 'Cinematic Scenes', 'Product Photography',
    'Fantasy Art', 'Anime', 'Landscape', 'Architecture', 'Sci-Fi',
    'Concept Art', 'Abstract Art',
  ];

  const categoryMap = {};
  for (const name of categories) {
    const cat = await Category.findOneAndUpdate(
      { name },
      { name },
      { returnDocument: 'after', upsert: true }
    );
    categoryMap[name] = cat.id;
  }
  console.log('Categories seeded');

  const tagNames = [
    'ultra realistic', '8k', 'dramatic lighting', 'studio lighting', 'photorealistic',
    'volumetric lighting', 'macro', 'film grain', 'bokeh', 'soft lighting',
    'cyberpunk', 'futuristic', 'cinematic', 'dark mood', 'golden hour',
    'neon lights', 'depth of field', 'ultra detailed', 'trending on artstation',
    'octane render', 'hyperrealistic', 'oil painting style', 'watercolor', 'concept art',
  ];

  const tagMap = {};
  for (const name of tagNames) {
    const tag = await Tag.findOneAndUpdate(
      { name },
      { name },
      { returnDocument: 'after', upsert: true }
    );
    tagMap[name] = tag.id;
  }
  console.log('Tags seeded');

  const prompts = [
    {
      title: 'Epic Cinematic Warrior Portrait',
      promptText: 'cinematic portrait of a battle-hardened warrior, dramatic lighting, 8k, ultra detailed, film grain, dark background, intense eyes, realistic skin texture, photorealistic',
      category: 'Portrait Photography',
      tags: ['cinematic', 'dramatic lighting', '8k', 'ultra detailed', 'film grain', 'photorealistic'],
      isFavorite: true,
      rating: 5,
    },
    {
      title: 'Neon Cyberpunk City Street',
      promptText: 'rain-slicked cyberpunk city street at night, neon signs reflecting on wet pavement, volumetric fog, cinematic lighting, photorealistic, 8k, futuristic, blade runner aesthetic',
      category: 'Sci-Fi',
      tags: ['cyberpunk', 'neon lights', 'volumetric lighting', 'cinematic', '8k', 'futuristic', 'photorealistic'],
      isFavorite: true,
      rating: 5,
    },
    {
      title: 'Ethereal Fantasy Forest',
      promptText: 'magical glowing forest with fireflies, soft golden light filtering through ancient trees, ethereal mist, fantasy art style, ultra detailed, trending on artstation, concept art',
      category: 'Fantasy Art',
      tags: ['golden hour', 'soft lighting', 'ultra detailed', 'trending on artstation', 'concept art'],
      isFavorite: false,
      rating: 4,
    },
    {
      title: 'Luxury Watch Product Shot',
      promptText: 'luxury mechanical watch on black marble surface, studio lighting, bokeh background, macro photography, ultra detailed, photorealistic, commercial photography style',
      category: 'Product Photography',
      tags: ['studio lighting', 'bokeh', 'macro', 'ultra detailed', 'photorealistic'],
      isFavorite: true,
      rating: 5,
    },
    {
      title: 'Anime Girl in Rain',
      promptText: 'anime girl standing in the rain, detailed eyes, soft lighting, wet hair, melancholic expression, Studio Ghibli inspired, ultra detailed, cinematic composition',
      category: 'Anime',
      tags: ['soft lighting', 'ultra detailed', 'cinematic'],
      isFavorite: false,
      rating: 4,
    },
    {
      title: 'Dramatic Mountain Sunrise',
      promptText: 'towering snow-capped mountain peaks at sunrise, dramatic god rays through clouds, golden hour light, ultra realistic, 8k, landscape photography, volumetric lighting',
      category: 'Landscape',
      tags: ['golden hour', 'volumetric lighting', '8k', 'ultra realistic', 'dramatic lighting'],
      isFavorite: false,
      rating: 4,
    },
    {
      title: 'Futuristic Megacity Architecture',
      promptText: 'futuristic megacity skyline with floating platforms and holographic billboards, rainy dystopian atmosphere, ultra detailed, cinematic wide-angle shot, 8k, sci-fi architecture',
      category: 'Architecture',
      tags: ['futuristic', 'cinematic', 'ultra detailed', '8k', 'depth of field'],
      isFavorite: false,
      rating: 3,
    },
    {
      title: 'Abstract Digital Art - Neural Storm',
      promptText: 'abstract digital painting of swirling neural connections, vibrant electric blue and purple colors, 3D depth, trending on artstation, concept art, ultra detailed, octane render',
      category: 'Abstract Art',
      tags: ['trending on artstation', 'octane render', 'ultra detailed', 'concept art'],
      isFavorite: false,
      rating: 4,
    },
    {
      title: 'Portrait - Golden Hour Glow',
      promptText: 'close-up portrait of a woman with warm golden hour light, natural bokeh background, film grain, soft skin tones, editorial photography style, 8k, ultra detailed',
      category: 'Portrait Photography',
      tags: ['golden hour', 'bokeh', 'film grain', 'ultra detailed', '8k', 'soft lighting'],
      isFavorite: true,
      rating: 5,
    },
    {
      title: 'Alien Planet Landscape',
      promptText: 'alien desert landscape with twin moons rising, bioluminescent plants, dramatic sky with nebula, cinematic composition, ultra detailed, sci-fi concept art, octane render, 8k',
      category: 'Sci-Fi',
      tags: ['cinematic', 'ultra detailed', 'octane render', '8k', 'concept art'],
      isFavorite: true,
      rating: 5,
    },
    {
      title: 'Steampunk Explorer Character',
      promptText: 'steampunk adventurer in intricate brass-gear coat, clutching a glowing compass, dramatic lighting, detailed costume, fantasy art, trending on artstation, hyperrealistic',
      category: 'Concept Art',
      tags: ['dramatic lighting', 'ultra detailed', 'trending on artstation', 'hyperrealistic'],
      isFavorite: false,
      rating: 3,
    },
    {
      title: 'Cinematic Ocean Storm',
      promptText: 'massive ocean storm with towering waves, lone lighthouse in the distance, dramatic stormy sky, volumetric lighting, cinematic, 8k, photorealistic, film grain',
      category: 'Cinematic Scenes',
      tags: ['cinematic', 'dramatic lighting', '8k', 'film grain', 'volumetric lighting', 'photorealistic'],
      isFavorite: false,
      rating: 4,
    },
    {
      title: 'Macro Crystal Closeup',
      promptText: 'extreme macro photograph of amethyst crystal, micro details, studio lighting, bokeh, sharp focus, 8k, ultra realistic, photorealistic',
      category: 'Product Photography',
      tags: ['macro', 'studio lighting', 'bokeh', '8k', 'ultra realistic', 'photorealistic'],
      isFavorite: false,
      rating: 3,
    },
    {
      title: 'Dark Fantasy Dragon',
      promptText: 'massive black dragon perched on gothic castle ruins, lightning storm, dramatic dark lighting, ultra detailed scales, fantasy art, trending on artstation, cinematic, 8k',
      category: 'Fantasy Art',
      tags: ['dramatic lighting', 'ultra detailed', 'trending on artstation', 'cinematic', '8k'],
      isFavorite: true,
      rating: 5,
    },
    {
      title: 'Minimalist Architecture — White Space',
      promptText: 'minimalist modern house with clean white walls and natural wood accents, bright natural light, architectural photography, ultra realistic, 8k, sharp geometry',
      category: 'Architecture',
      tags: ['ultra realistic', '8k', 'studio lighting', 'ultra detailed'],
      isFavorite: false,
      rating: 3,
    },
  ];

  const createdPrompts = [];
  for (const p of prompts) {
    const tagIds = (p.tags || []).map(name => tagMap[name]).filter(Boolean);
    const doc = await Prompt.create({
      title: p.title,
      promptText: p.promptText,
      categoryId: categoryMap[p.category] || null,
      isFavorite: !!p.isFavorite,
      rating: p.rating || null,
      tagIds,
    });
    createdPrompts.push(doc);
  }
  console.log('Prompts seeded');

  const firstTen = createdPrompts.slice(0, 10).map(p => p.id);
  await Collection.create({
    name: 'Best Cinematic Prompts',
    description: 'A curated list of the best cinematic and atmospheric prompts',
    promptIds: firstTen.slice(0, 4),
  });
  await Collection.create({
    name: 'Portrait Photography',
    description: 'Top portrait prompts for realistic and editorial photography',
    promptIds: firstTen.slice(1, 5),
  });
  await Collection.create({
    name: 'Fantasy & Sci-Fi',
    description: 'Otherworldly prompts for fantasy art and science fiction scenes',
    promptIds: firstTen.slice(4, 8),
  });
  console.log('Collections seeded');

  console.log('Seeding complete');
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
