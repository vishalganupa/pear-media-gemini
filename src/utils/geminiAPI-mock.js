// MOCK Gemini API - No rate limits, instant responses
// Use this during development, switch to real API only for demo recording

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Text Enhancement
export const enhancePromptWithGemini = async (userInput) => {
  console.log('🧪 MOCK: Enhancing prompt...', userInput);
  
  // Simulate API delay
  await delay(2000);
  
  // Generate enhanced prompt based on input
  const enhancements = {
    'sunset on beach': 'A breathtaking sunset over a pristine tropical beach, captured in stunning photorealistic detail with golden hour lighting. The scene features dramatic orange and pink hues painting the sky, gentle waves lapping at white sand, palm trees silhouetted against the vibrant horizon. Shot from a low angle with professional DSLR quality, f/2.8 aperture, creating a warm, inviting cinematic atmosphere.',
    
    'cat playing piano': 'An adorable tabby cat sitting at a grand piano, captured in a whimsical photorealistic style with soft studio lighting. The scene features detailed fur texture, tiny paws on ivory keys, concentrated expression. Shot from a side angle with warm ambient lighting, shallow depth of field blurring the background, creating a charming and heartwarming atmosphere.',
    
    'futuristic city': 'A sprawling futuristic cityscape at night, rendered in stunning cyberpunk style with dramatic neon lighting. The scene features towering glass skyscrapers with holographic advertisements, flying vehicles, reflective rain-soaked streets. Shot from an elevated wide-angle perspective with vibrant purple and blue color palette, creating an immersive sci-fi atmosphere.',
    
    'mountain landscape': 'A majestic mountain landscape at golden hour, captured in epic photorealistic detail with dramatic natural lighting. The scene features snow-capped peaks, alpine meadows with wildflowers, crystal-clear lake reflecting the mountains. Shot from an elevated vantage point with wide-angle lens, rich earth tones and vibrant blues, creating an awe-inspiring wilderness atmosphere.',
    
    'dog': 'A beautiful golden retriever in a natural outdoor setting, captured in photorealistic detail with soft golden hour lighting. The scene features glossy fur texture, friendly expression, lush green background. Shot at dog eye-level with a 50mm lens, f/1.8 aperture creating beautiful bokeh, warm color palette, creating an inviting and joyful atmosphere.',
  };
  
  // Check if we have a specific enhancement
  const lowerInput = userInput.toLowerCase();
  for (const [key, value] of Object.entries(enhancements)) {
    if (lowerInput.includes(key)) {
      return value;
    }
  }
  
  // Generic enhancement for any input
  return `A stunning ${userInput}, captured in breathtaking photorealistic detail with professional lighting. The scene features dramatic composition, rich color palette with vibrant hues, and intricate details. Shot with a professional DSLR camera from an optimal angle, perfect depth of field, creating an immersive and captivating atmosphere with cinematic quality.`;
};

// Mock Image Generation
export const generateImageWithGemini = async (prompt) => {
  console.log('🧪 MOCK: Generating image visualization...');
  
  await delay(2500);
  
  return createTextImage(prompt, 
    `This visualization represents: ${prompt}. ` +
    `The image features stunning composition with vibrant colors, dramatic lighting effects, ` +
    `and professional-grade artistic quality. Elements include carefully balanced foreground ` +
    `and background, rich texture details, atmospheric depth, and a cohesive color scheme ` +
    `that enhances the overall mood and visual impact of the scene.`
  );
};

// Create visualization canvas
const createTextImage = (prompt, description) => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  // Random gradient colors based on prompt keywords
  const colors = getColorsFromPrompt(prompt);
  const gradient = ctx.createLinearGradient(0, 0, 1024, 768);
  gradient.addColorStop(0, colors[0]);
  gradient.addColorStop(0.5, colors[1]);
  gradient.addColorStop(1, colors[2]);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 768);

  // Decorative circles
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  for (let i = 0; i < 30; i++) {
    ctx.beginPath();
    ctx.arc(
      Math.random() * 1024,
      Math.random() * 768,
      Math.random() * 150,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // Title
  ctx.fillStyle = 'white';
  ctx.font = 'bold 36px Arial';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 15;
  ctx.fillText('AI Generated Visualization', 512, 70);

  // Prompt box
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(50, 110, 924, 120);
  
  ctx.fillStyle = 'white';
  ctx.font = '20px Arial';
  ctx.textAlign = 'left';
  
  const promptWords = prompt.split(' ');
  let line = '';
  let y = 145;
  
  promptWords.forEach(word => {
    const testLine = line + word + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 880) {
      ctx.fillText(line, 70, y);
      line = word + ' ';
      y += 30;
    } else {
      line = testLine;
    }
  });
  ctx.fillText(line, 70, y);

  // Description box
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(50, 260, 924, 450);
  
  ctx.fillStyle = 'white';
  ctx.font = '18px Arial';
  
  const descWords = description.split(' ');
  line = '';
  y = 300;
  
  descWords.forEach(word => {
    const testLine = line + word + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 880) {
      ctx.fillText(line, 70, y);
      line = word + ' ';
      y += 28;
      if (y > 680) return;
    } else {
      line = testLine;
    }
  });
  if (y <= 680) {
    ctx.fillText(line, 70, y);
  }

  // Footer
  ctx.font = 'italic 16px Arial';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillText('🧪 MOCK Mode - Powered by Gemini 2.0 Flash (Demo)', 512, 740);

  return canvas.toDataURL('image/png');
};

// Helper to get colors based on prompt keywords
const getColorsFromPrompt = (prompt) => {
  const lowerPrompt = prompt.toLowerCase();
  
  if (lowerPrompt.includes('sunset') || lowerPrompt.includes('beach')) {
    return ['#FF6B6B', '#FFA500', '#FFD700'];
  } else if (lowerPrompt.includes('night') || lowerPrompt.includes('city')) {
    return ['#1a1a2e', '#16213e', '#0f3460'];
  } else if (lowerPrompt.includes('forest') || lowerPrompt.includes('nature')) {
    return ['#2d5016', '#4a7c59', '#87A96B'];
  } else if (lowerPrompt.includes('space') || lowerPrompt.includes('cosmic')) {
    return ['#0B0C10', '#1F2833', '#C5C6C7'];
  } else if (lowerPrompt.includes('mountain')) {
    return ['#4A5859', '#7D8F9B', '#B8C5D6'];
  } else {
    return ['#667eea', '#764ba2', '#f093fb'];
  }
};

// Mock Image Analysis
export const analyzeImageWithGemini = async (base64Image) => {
  console.log('🧪 MOCK: Analyzing image...');
  
  await delay(2000);
  
  // Generate realistic mock analysis
  const mockAnalyses = [
    {
      mainSubject: "A scenic mountain landscape with alpine meadows and snow-capped peaks in the background",
      colorPalette: ["Deep Blue", "Forest Green", "Snow White", "Sky Blue"],
      artisticStyle: "Photorealistic landscape photography with wide-angle perspective",
      lighting: "Natural golden hour lighting from the right, creating long shadows and warm highlights",
      composition: "Rule of thirds with strong leading lines from the foreground path to background mountains",
      mood: "Peaceful, majestic, and awe-inspiring",
      technicalDetails: "Wide-angle lens (16-35mm), f/11 aperture for deep depth of field, low ISO for maximum detail",
      keyElements: ["Mountain peaks", "Alpine meadow", "Clear sky", "Natural lighting"]
    },
    {
      mainSubject: "A portrait of a person with warm, engaging expression and natural pose",
      colorPalette: ["Warm Beige", "Soft Brown", "Cream White", "Golden Amber"],
      artisticStyle: "Natural portrait photography with shallow depth of field",
      lighting: "Soft diffused lighting from the left creating gentle shadows and dimensional depth",
      composition: "Classic portrait composition with subject positioned slightly off-center",
      mood: "Warm, approachable, and intimate",
      technicalDetails: "Portrait lens (85mm), f/2.8 aperture creating beautiful bokeh, medium ISO",
      keyElements: ["Human subject", "Blurred background", "Natural expression", "Soft lighting"]
    },
    {
      mainSubject: "An urban architectural scene featuring modern buildings and geometric patterns",
      colorPalette: ["Steel Gray", "Concrete Gray", "Sky Blue", "Glass Reflection"],
      artisticStyle: "Modern architectural photography with emphasis on geometric forms",
      lighting: "Bright daylight with strong shadows creating dramatic contrast",
      composition: "Symmetrical composition with converging lines and geometric patterns",
      mood: "Modern, sophisticated, and structured",
      technicalDetails: "Tilt-shift lens for architectural correction, f/8 for sharp details, low ISO",
      keyElements: ["Building facades", "Geometric shapes", "Glass reflections", "Urban environment"]
    }
  ];
  
  // Return random analysis
  return mockAnalyses[Math.floor(Math.random() * mockAnalyses.length)];
};

// Mock Variation Generation
export const generateVariationWithGemini = async (analysis, originalBase64) => {
  console.log('🧪 MOCK: Generating style variation...');
  
  await delay(2500);
  
  return createVariationImage(
    analysis,
    `An artistic reinterpretation maintaining the essence of ${analysis.mainSubject}. ` +
    `This variation transforms the original ${analysis.artisticStyle} into a bold new style ` +
    `while preserving the ${analysis.mood} mood. The color palette shifts to incorporate ` +
    `complementary tones while maintaining visual harmony. The composition has been reimagined ` +
    `with a fresh perspective, creating an entirely new artistic experience while honoring ` +
    `the spirit of the original work.`
  );
};

// Create variation visualization
const createVariationImage = (analysis, description) => {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');

  // Use analyzed colors with variation
  const baseColors = analysis.colorPalette || ['Purple', 'Pink', 'Blue'];
  const colorMap = {
    'Blue': '#4A90E2',
    'Green': '#7ED321',
    'Red': '#D0021B',
    'Yellow': '#F5A623',
    'Purple': '#9013FE',
    'Pink': '#EC4899',
    'Orange': '#F97316',
    'Gray': '#6B7280',
    'Brown': '#92400E',
    'White': '#F3F4F6',
    'Deep': '#1E3A8A',
    'Forest': '#065F46',
    'Snow': '#F1F5F9',
    'Sky': '#38BDF8',
    'Warm': '#FB923C',
    'Soft': '#FDE68A',
    'Cream': '#FEF3C7',
    'Golden': '#FBBF24',
    'Steel': '#64748B',
    'Concrete': '#9CA3AF',
    'Glass': '#E0F2FE'
  };

  // Get colors
  const gradientColors = baseColors.map(color => {
    const colorKey = Object.keys(colorMap).find(key => color.includes(key));
    return colorMap[colorKey] || '#667eea';
  });

  const gradient = ctx.createLinearGradient(0, 0, 1024, 768);
  gradientColors.forEach((color, i) => {
    gradient.addColorStop(i / (gradientColors.length - 1), color);
  });
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 768);

  // Artistic overlay
  ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
  for (let i = 0; i < 40; i++) {
    ctx.beginPath();
    ctx.arc(
      Math.random() * 1024,
      Math.random() * 768,
      Math.random() * 120,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // Title
  ctx.fillStyle = 'white';
  ctx.font = 'bold 40px Arial';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 20;
  ctx.fillText('Style Variation', 512, 70);

  // Info box
  ctx.shadowBlur = 0;
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(50, 110, 924, 100);
  
  ctx.fillStyle = 'white';
  ctx.font = 'bold 22px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(`Original Style: ${analysis.artisticStyle}`, 512, 145);
  ctx.font = '18px Arial';
  ctx.fillText(`Mood: ${analysis.mood}`, 512, 180);

  // Description box
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(50, 240, 924, 470);
  
  ctx.fillStyle = 'white';
  ctx.font = '20px Arial';
  ctx.textAlign = 'left';
  
  const words = description.split(' ');
  let line = '';
  let y = 280;
  
  words.forEach(word => {
    const testLine = line + word + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 880) {
      ctx.fillText(line, 70, y);
      line = word + ' ';
      y += 30;
      if (y > 680) return;
    } else {
      line = testLine;
    }
  });
  if (y <= 680) {
    ctx.fillText(line, 70, y);
  }

  // Footer
  ctx.font = 'italic 16px Arial';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.fillText('🧪 MOCK Mode - AI Variation Demo', 512, 740);

  return canvas.toDataURL('image/png');
};

// File to Base64
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};