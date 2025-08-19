const fs = require('fs');
const path = require('path');

// Romanization mapping for all categories
const romanizationData = {
  emosi: [
    { korea: "기쁘다", romaji: "gippeuda" },
    { korea: "슬프다", romaji: "seulpeuda" },
    { korea: "화나다", romaji: "hwanada" },
    { korea: "무섭다", romaji: "museopda" },
    { korea: "놀라다", romaji: "nollada" },
    { korea: "사랑하다", romaji: "saranghada" },
    { korea: "걱정하다", romaji: "geokjeonghada" },
    { korea: "부끄럽다", romaji: "bukkeureupda" },
    { korea: "피곤하다", romaji: "pigonhada" },
    { korea: "행복하다", romaji: "haengbokhada" },
    { korea: "화내다", romaji: "hwanaeda" },
    { korea: "웃다", romaji: "utda" },
    { korea: "울다", romaji: "ulda" },
    { korea: "감동하다", romaji: "gamdonghada" },
    { korea: "놀라다", romaji: "nollada" },
    { korea: "실망하다", romaji: "silmanghada" },
    { korea: "기대하다", romaji: "gidaehada" },
    { korea: "질투하다", romaji: "jiltuhada" },
    { korea: "미안하다", romaji: "mianhada" },
    { korea: "고맙다", romaji: "gomapda" },
    { korea: "외롭다", romaji: "oeropda" },
    { korea: "심심하다", romaji: "simsimhada" },
    { korea: "재미있다", romaji: "jaemiitda" },
    { korea: "재미없다", romaji: "jaemieopsda" },
    { korea: "신나다", romaji: "sinnada" },
    { korea: "우울하다", romaji: "uulhada" },
    { korea: "스트레스", romaji: "seuteureseu" },
    { korea: "편안하다", romaji: "pyeonanhada" },
    { korea: "불안하다", romaji: "buranhada" }
  ],
  keluarga: [
    { korea: "가족", romaji: "gajok" },
    { korea: "아버지", romaji: "abeoji" },
    { korea: "어머니", romaji: "eomeoni" },
    { korea: "아들", romaji: "adeul" },
    { korea: "딸", romaji: "ttal" },
    { korea: "형", romaji: "hyeong" },
    { korea: "누나", romaji: "nuna" },
    { korea: "오빠", romaji: "oppa" },
    { korea: "언니", romaji: "eonni" },
    { korea: "동생", romaji: "dongsaeng" },
    { korea: "할아버지", romaji: "harabeoji" },
    { korea: "할머니", romaji: "halmeoni" },
    { korea: "삼촌", romaji: "samchon" },
    { korea: "이모", romaji: "imo" },
    { korea: "고모", romaji: "gomo" },
    { korea: "외삼촌", romaji: "oesamchon" },
    { korea: "사촌", romaji: "sachon" },
    { korea: "조카", romaji: "joka" },
    { korea: "며느리", romaji: "myeoneuri" },
    { korea: "사위", romaji: "sawi" }
  ],
  warna: [
    { korea: "색깔", romaji: "saekgal" },
    { korea: "검은색", romaji: "geomeunsaek" },
    { korea: "흰색", romaji: "huinsaek" },
    { korea: "빨간색", romaji: "ppalgansaek" },
    { korea: "파란색", romaji: "paransaek" },
    { korea: "노란색", romaji: "noransaek" },
    { korea: "초록색", romaji: "choroksaek" },
    { korea: "보라색", romaji: "borasaek" },
    { korea: "분홍색", romaji: "bunhongsaek" },
    { korea: "주황색", romaji: "juhwangsaek" },
    { korea: "회색", romaji: "hoesaek" },
    { korea: "갈색", romaji: "galsaek" },
    { korea: "금색", romaji: "geumsaek" },
    { korea: "은색", romaji: "eunsaek" },
    { korea: "연한", romaji: "yeonhan" },
    { korea: "진한", romaji: "jinhan" },
    { korea: "밝은", romaji: "balgeun" },
    { korea: "어두운", romaji: "eoduun" },
    { korea: "투명한", romaji: "tumyeonghan" },
    { korea: "화려한", romaji: "hwaryeohan" }
  ],
  tubuh: [
    { korea: "몸", romaji: "mom" },
    { korea: "머리", romaji: "meori" },
    { korea: "얼굴", romaji: "eolgul" },
    { korea: "눈", romaji: "nun" },
    { korea: "코", romaji: "ko" },
    { korea: "입", romaji: "ip" },
    { korea: "귀", romaji: "gwi" },
    { korea: "목", romaji: "mok" },
    { korea: "어깨", romaji: "eokkae" },
    { korea: "팔", romaji: "pal" },
    { korea: "손", romaji: "son" },
    { korea: "손가락", romaji: "son-garak" },
    { korea: "가슴", romaji: "gaseum" },
    { korea: "배", romaji: "bae" },
    { korea: "등", romaji: "deung" },
    { korea: "허리", romaji: "heori" },
    { korea: "다리", romaji: "dari" },
    { korea: "무릎", romaji: "mureup" },
    { korea: "발", romaji: "bal" },
    { korea: "발가락", romaji: "bal-garak" },
    { korea: "치아", romaji: "chia" },
    { korea: "혀", romaji: "hyeo" },
    { korea: "심장", romaji: "simjang" },
    { korea: "폐", romaji: "pye" },
    { korea: "뇌", romaji: "noe" }
  ],
  hewan: [
    { korea: "동물", romaji: "dongmul" },
    { korea: "개", romaji: "gae" },
    { korea: "고양이", romaji: "goyangi" },
    { korea: "새", romaji: "sae" },
    { korea: "물고기", romaji: "mulgogi" },
    { korea: "말", romaji: "mal" },
    { korea: "소", romaji: "so" },
    { korea: "돼지", romaji: "dwaeji" },
    { korea: "닭", romaji: "dak" },
    { korea: "양", romaji: "yang" },
    { korea: "염소", romaji: "yeomso" },
    { korea: "토끼", romaji: "tokki" },
    { korea: "곰", romaji: "gom" },
    { korea: "호랑이", romaji: "horangi" },
    { korea: "사자", romaji: "saja" },
    { korea: "코끼리", romaji: "kokkiri" },
    { korea: "기린", romaji: "girin" },
    { korea: "원숭이", romaji: "wonsungi" },
    { korea: "펭귄", romaji: "penggwin" },
    { korea: "거북이", romaji: "geobuki" },
    { korea: "뱀", romaji: "baem" },
    { korea: "개구리", romaji: "gaeguri" },
    { korea: "나비", romaji: "nabi" },
    { korea: "벌", romaji: "beol" },
    { korea: "거미", romaji: "geomi" }
  ],
  waktu: [
    { korea: "시간", romaji: "sigan" },
    { korea: "년", romaji: "nyeon" },
    { korea: "월", romaji: "wol" },
    { korea: "일", romaji: "il" },
    { korea: "시", romaji: "si" },
    { korea: "분", romaji: "bun" },
    { korea: "초", romaji: "cho" },
    { korea: "오늘", romaji: "oneul" },
    { korea: "내일", romaji: "naeil" },
    { korea: "어제", romaji: "eoje" },
    { korea: "아침", romaji: "achim" },
    { korea: "점심", romaji: "jeomsim" },
    { korea: "저녁", romaji: "jeonyeok" },
    { korea: "밤", romaji: "bam" },
    { korea: "새벽", romaji: "saebyeok" },
    { korea: "오전", romaji: "ojeon" },
    { korea: "오후", romaji: "ohu" },
    { korea: "지금", romaji: "jigeum" },
    { korea: "나중에", romaji: "najunge" },
    { korea: "빨리", romaji: "ppalli" },
    { korea: "천천히", romaji: "cheoncheonhi" },
    { korea: "항상", romaji: "hangsang" },
    { korea: "가끔", romaji: "gakkeum" },
    { korea: "자주", romaji: "jaju" },
    { korea: "주말", romaji: "jumal" },
    { korea: "평일", romaji: "pyeongil" },
    { korea: "휴일", romaji: "hyuil" },
    { korea: "생일", romaji: "saengil" }
  ],
  angka: [
    { korea: "숫자", romaji: "sutja" },
    { korea: "영", romaji: "yeong" },
    { korea: "일", romaji: "il" },
    { korea: "이", romaji: "i" },
    { korea: "삼", romaji: "sam" },
    { korea: "사", romaji: "sa" },
    { korea: "오", romaji: "o" },
    { korea: "육", romaji: "yuk" },
    { korea: "칠", romaji: "chil" },
    { korea: "팔", romaji: "pal" },
    { korea: "구", romaji: "gu" },
    { korea: "십", romaji: "sip" },
    { korea: "백", romaji: "baek" },
    { korea: "천", romaji: "cheon" }
  ],
  pakaian: [
    { korea: "옷", romaji: "ot" },
    { korea: "셔츠", romaji: "syeocheu" },
    { korea: "바지", romaji: "baji" },
    { korea: "치마", romaji: "chima" },
    { korea: "드레스", romaji: "deureseu" },
    { korea: "재킷", romaji: "jaekit" },
    { korea: "코트", romaji: "koteu" },
    { korea: "스웨터", romaji: "seuweteo" },
    { korea: "티셔츠", romaji: "tisyeocheu" },
    { korea: "청바지", romaji: "cheongbaji" },
    { korea: "양말", romaji: "yangmal" },
    { korea: "신발", romaji: "sinbal" },
    { korea: "모자", romaji: "moja" },
    { korea: "장갑", romaji: "janggap" },
    { korea: "벨트", romaji: "belteu" },
    { korea: "넥타이", romaji: "nektai" },
    { korea: "스카프", romaji: "seukapeu" },
    { korea: "가방", romaji: "gabang" },
    { korea: "지갑", romaji: "jigap" },
    { korea: "시계", romaji: "sigye" },
    { korea: "반지", romaji: "banji" },
    { korea: "목걸이", romaji: "mokgeori" },
    { korea: "귀걸이", romaji: "gwigeori" },
    { korea: "선글라스", romaji: "seongeullaseu" }
  ]
};

// Process each category
const vocabularyCategories = ['emosi', 'keluarga', 'warna', 'tubuh', 'hewan', 'waktu', 'angka', 'pakaian'];

vocabularyCategories.forEach(category => {
  try {
    const filePath = path.join(__dirname, '..', 'data', 'kosakata', `${category}.json`);
    
    if (!fs.existsSync(filePath)) {
      console.log(`File ${category}.json does not exist, skipping...`);
      return;
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const romanizations = romanizationData[category] || [];
    
    // Create a map for quick lookup
    const romajiMap = {};
    romanizations.forEach(item => {
      romajiMap[item.korea] = item.romaji;
    });
    
    // Update each word with romanization
    data.kata = data.kata.map(item => {
      const romaji = romajiMap[item.korea] || item.korea.toLowerCase();
      return {
        ...item,
        romaji: romaji
      };
    });
    
    // Write back to file
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    console.log(`✅ Updated ${category}.json with romanization`);
    
  } catch (error) {
    console.log(`❌ Error processing ${category}:`, error.message);
  }
});

console.log('\n🎉 Romanization update complete!');
