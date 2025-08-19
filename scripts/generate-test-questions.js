const fs = require('fs');
const path = require('path');

// Read all vocabulary files
const vocabularyCategories = [
  'makanan', 'emosi', 'keluarga', 'warna', 'tubuh', 
  'hewan', 'waktu', 'angka', 'pakaian'
];

const allVocabulary = [];

// Load all vocabulary data
vocabularyCategories.forEach(category => {
  try {
    const filePath = path.join(__dirname, '..', 'data', 'kosakata', `${category}.json`);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    data.kata.forEach(item => {
      allVocabulary.push({
        korean: item.korea,
        meaning: item.arti,
        romaji: item.romaji || item.korea.toLowerCase(),
        category: category
      });
    });
  } catch (error) {
    console.log(`Error loading ${category}:`, error.message);
  }
});

console.log(`Loaded ${allVocabulary.length} vocabulary items`);

// Generate questions
const questions = [];

// Helper function to get random wrong answers
function getRandomWrongAnswers(correctAnswer, category, count = 2) {
  const sameCategory = allVocabulary.filter(item => 
    item.category === category && item.meaning !== correctAnswer
  );
  const otherCategory = allVocabulary.filter(item => 
    item.category !== category && item.meaning !== correctAnswer
  );
  
  const wrongAnswers = [];
  
  // Try to get at least 1 from same category if possible
  if (sameCategory.length > 0 && count > 0) {
    const sameCategoryAnswer = sameCategory[Math.floor(Math.random() * sameCategory.length)];
    wrongAnswers.push(sameCategoryAnswer.meaning);
    count--;
  }
  
  // Fill the rest from other categories
  while (wrongAnswers.length < 2 && otherCategory.length > 0) {
    const randomAnswer = otherCategory[Math.floor(Math.random() * otherCategory.length)];
    if (!wrongAnswers.includes(randomAnswer.meaning)) {
      wrongAnswers.push(randomAnswer.meaning);
    }
  }
  
  return wrongAnswers;
}

// Generate Korean to Indonesian questions
allVocabulary.forEach((item, index) => {
  if (questions.length >= 200) return;
  
  const wrongAnswers = getRandomWrongAnswers(item.meaning, item.category);
  const allChoices = [item.meaning, ...wrongAnswers].sort(() => Math.random() - 0.5);
  
  questions.push({
    pertanyaan: `Apa arti dari '${item.korean}'?`,
    pilihan: allChoices,
    jawaban: item.meaning,
    kategori: item.category,
    tipe: "korean-to-indonesian"
  });
});

// Generate Indonesian to Korean questions for variety
if (questions.length < 200) {
  const remainingSlots = 200 - questions.length;
  const shuffledVocab = [...allVocabulary].sort(() => Math.random() - 0.5);
  
  for (let i = 0; i < remainingSlots && i < shuffledVocab.length; i++) {
    const item = shuffledVocab[i];
    
    // Get wrong Korean answers
    const wrongKoreanAnswers = [];
    const otherItems = allVocabulary.filter(v => v.korean !== item.korean);
    
    while (wrongKoreanAnswers.length < 2 && otherItems.length > 0) {
      const randomItem = otherItems[Math.floor(Math.random() * otherItems.length)];
      if (!wrongKoreanAnswers.includes(randomItem.korean)) {
        wrongKoreanAnswers.push(randomItem.korean);
      }
    }
    
    const allChoices = [item.korean, ...wrongKoreanAnswers].sort(() => Math.random() - 0.5);
    
    questions.push({
      pertanyaan: `Bagaimana cara mengatakan '${item.meaning}' dalam bahasa Korea?`,
      pilihan: allChoices,
      jawaban: item.korean,
      kategori: item.category,
      tipe: "indonesian-to-korean"
    });
  }
}

// Add some basic phrase questions for variety
const basicPhrases = [
  { korean: "안녕하세요", meaning: "Halo", category: "basic" },
  { korean: "감사합니다", meaning: "Terima kasih", category: "basic" },
  { korean: "죄송합니다", meaning: "Maaf", category: "basic" },
  { korean: "실례합니다", meaning: "Permisi", category: "basic" },
  { korean: "안녕히 가세요", meaning: "Sampai jumpa", category: "basic" },
  { korean: "어디예요?", meaning: "Di mana?", category: "basic" },
  { korean: "얼마예요?", meaning: "Berapa harganya?", category: "basic" },
  { korean: "도와주세요", meaning: "Tolong bantu saya", category: "basic" },
  { korean: "이거 주세요", meaning: "Tolong berikan ini", category: "basic" },
  { korean: "네", meaning: "Ya", category: "basic" },
  { korean: "아니요", meaning: "Tidak", category: "basic" },
  { korean: "모르겠어요", meaning: "Saya tidak tahu", category: "basic" },
  { korean: "괜찮아요", meaning: "Tidak apa-apa", category: "basic" },
  { korean: "좋아요", meaning: "Bagus", category: "basic" },
  { korean: "싫어요", meaning: "Tidak suka", category: "basic" }
];

// Add phrase questions if we still have room
const remainingForPhrases = Math.min(15, 200 - questions.length);
for (let i = 0; i < remainingForPhrases; i++) {
  const phrase = basicPhrases[i];
  
  // Generate wrong answers from other phrases
  const wrongAnswers = [];
  const otherPhrases = basicPhrases.filter(p => p.meaning !== phrase.meaning);
  
  while (wrongAnswers.length < 2 && otherPhrases.length > 0) {
    const randomPhrase = otherPhrases[Math.floor(Math.random() * otherPhrases.length)];
    if (!wrongAnswers.includes(randomPhrase.meaning)) {
      wrongAnswers.push(randomPhrase.meaning);
    }
  }
  
  const allChoices = [phrase.meaning, ...wrongAnswers].sort(() => Math.random() - 0.5);
  
  questions.push({
    pertanyaan: `Apa arti dari '${phrase.korean}'?`,
    pilihan: allChoices,
    jawaban: phrase.meaning,
    kategori: "frasa-dasar",
    tipe: "korean-to-indonesian"
  });
}

console.log(`Generated ${questions.length} questions`);

// Save to file
const outputPath = path.join(__dirname, '..', 'data', 'tes-level-comprehensive.json');
fs.writeFileSync(outputPath, JSON.stringify(questions, null, 2), 'utf8');

console.log(`Questions saved to ${outputPath}`);

// Generate statistics
const stats = {};
questions.forEach(q => {
  if (!stats[q.kategori]) stats[q.kategori] = 0;
  stats[q.kategori]++;
});

console.log('\nQuestions per category:');
Object.entries(stats).forEach(([category, count]) => {
  console.log(`${category}: ${count} questions`);
});
