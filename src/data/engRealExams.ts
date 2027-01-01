import type { DictionaryEntry } from "@/types";
import { VE_DICH_1_TO_5 } from "./engVeDich1to5";
import { VE_DICH_6_TO_10 } from "./engVeDich6to10";

export interface RealExamQuestion {
  id: string;
  num: number;
  part: "I" | "II" | "III" | "IV" | "V" | "VI" | "VII";
  qtype: "mcq" | "input";
  prompt: string;
  options?: string[];
  correctIndex?: number;
  answer?: string;
  acceptedAnswers?: string[];
  baseWord?: string;
  rewritePrefix?: string;
  signImage?: string;
  signText?: string;
  signKind?: "notice" | "email" | "prohibit" | "warning" | "info" | "eco" | "label";
  solution: string;
}

export interface RealExamSection {
  part: "I" | "II" | "III" | "IV" | "V" | "VI" | "VII";
  title: string;
  points: string;
  instruction?: string;
  passageTitle?: string;
  passage?: string;
  dictEntry?: DictionaryEntry;
}

export interface RealEnglishExam {
  id: string;
  yearLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  durationMinutes: number;
  sections: RealExamSection[];
  questions: RealExamQuestion[];
}

function normKey(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[.!]+$/g, "")
    .replace(/\s+/g, " ");
}

export function isRealAnswerCorrect(
  q: RealExamQuestion,
  mcqMap: Record<string, number>,
  textMap: Record<string, string>
): boolean {
  if (q.qtype === "mcq") {
    return mcqMap[q.id] === q.correctIndex;
  }
  const raw = textMap[q.id];
  if (!raw || !raw.trim()) return false;
  const u = normKey(raw);
  const targets = [q.answer || "", ...(q.acceptedAnswers || [])]
    .map(normKey)
    .filter(Boolean);
  return targets.includes(u);
}

/* ==================== 1. ĐỀ THI TUYỂN SINH 10 TP.HCM 2026 (CHÍNH THỨC) ==================== */

const EXAM_2026: RealEnglishExam = {
  id: "anh-ts10-2026",
  yearLabel: "2026-2027",
  title: "Đề thi Tuyển sinh 10 TP.HCM — Năm 2026-2027",
  subtitle: "Đề chính thức khoá ngày 01–02/06/2026 · Môn Tiếng Anh (40 câu)",
  badge: "Đề chính thức 2026-2027",
  durationMinutes: 90,
  sections: [
    { part: "I", title: "Part I. Choose the best answer", points: "3.5 pts", instruction: "Questions 1–14: Choose A, B, C or D." },
    { part: "II", title: "Part II. Signs & Notices", points: "0.5 pt", instruction: "Questions 15–16: Look at the sign or notice and choose the best answer." },
    {
      part: "III",
      title: "Part III. Cloze Passage",
      points: "1.5 pts",
      instruction: "Questions 17–22: Choose the word that best fits each space.",
      passage:
        "Deepfake technology has challenged the relationship between seeing and believing. A deepfake is a digitally changed image, video or audio recording that makes a person (17) _____ to say or do something they never actually said or did. Although image controlling is not new, recent advances in artificial intelligence have made the deepfakes more realistic, cheaper to produce, and (18) _____ to spread. As a result, deepfakes have come into entertainment, business and personal life. (19) _____ a deepfake is released, it continues to influence public opinion. A convincing fake video at a sensitive moment could damage a person’s (20) _____, affect opinions, or create panic before the truth is proved. Misinformation has a bad effect (21) _____ the public even after it is corrected. (22) _____, deepfakes even make the public disbelieve and doubt all real information. Therefore, everyone should treat information with caution.",
    },
    {
      part: "IV",
      title: "Part IV. Reading Comprehension",
      points: "1.5 pts",
      instruction: "Questions 23–26: True or False. Questions 27–28: Choose A, B, C or D.",
      passage:
        "I do a lot of mountain hiking, not climbing, so you know I’m talking about using feet, not ropes or pitons, to get me wherever I want, but my first law of relaxation is never to do a sport where a mistake can mean death.\n\nI recently discovered the hike of a lifetime: Cliff Trail on Vermont’s highest peak, the 4,393-foot (1,338-meter) Mount Mansfield. There are many ways to climb the Mansfield, but Cliff Trail starts near the top, so I took a van up there. I was hiking with a local guide.\n\nWhen we reached our destination, we hiked down a short path to Cliff Trail. For the rest of the morning, instead of going ever upwards, we climbed down wooden ladders, passed up rock faces, and crossed the side of the mountain. Besides mostly using feet, we used hands to hold onto roots, arms to pull us over steep rocks, and shoulders to get through narrow passages. Occasionally, my guide pushed and pulled me through the difficult spots. I was both scared and excited.\n\nWe started at 10 a.m., reached the summit around 3 p.m., and stopped there for a long slow look at Vermont. The view was marvellous.",
    },
    { part: "V", title: "Part V. Word Form", points: "1.5 pts", instruction: "Questions 29–34: Use the correct form of the word given." },
    {
      part: "VI",
      title: "Part VI. Dictionary Entry",
      points: "0.5 pt",
      instruction: "Questions 35–36: Complete the sentences with no more than THREE words from the entry.",
      dictEntry: {
        word: "habit",
        phonetic: "/ˈhæbɪt/",
        pos: "noun",
        definitions: [
          {
            meaning: "1. [countable] a thing that you do often and almost without thinking, especially something that is hard to stop doing",
            examples: [
              "You need to change your **eating habits**.",
              "Most of us **have** some undesirable **habits**.",
              "The strategy is helping children **develop the habit** of reading for fun.",
              "It's all right to borrow money occasionally, but don't **let it become a habit**.",
              "It's not easy for children to **break the habit** of using digital devices while having meals.",
            ],
          },
        ],
      },
    },
    { part: "VII", title: "Part VII. Sentence Transformation", points: "1.0 pt", instruction: "Questions 37–40: Rewrite each sentence so that it means almost the same as the first." },
  ],
  questions: [
    { id: "e26-1", num: 1, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["avoid**ed**", "frighten**ed**", "attract**ed**", "suggest**ed**"], correctIndex: 1, solution: "frightened đọc /-d/; avoided, attracted, suggested đọc /-ɪd/." },
    { id: "e26-2", num: 2, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["**c**hemist", "**s**ensor", "pen**c**il", "devi**c**e"], correctIndex: 0, solution: "ch trong chemist đọc /k/; s/c trong các từ còn lại đọc /s/." },
    { id: "e26-3", num: 3, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["listen", "control", "begin", "decide"], correctIndex: 0, solution: "listen nhấn âm 1; control, begin, decide nhấn âm 2." },
    { id: "e26-4", num: 4, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["brilliant", "beautiful", "natural", "important"], correctIndex: 3, solution: "important nhấn âm 2; các từ còn lại nhấn âm 1." },
    { id: "e26-5", num: 5, part: "I", qtype: "mcq", prompt: "Son: Where should I put the vegetables you bought from the supermarket?\nMom: You’d better put them _____ the fridge.", options: ["in", "with", "at", "to"], correctIndex: 0, solution: "Cụm **in the fridge**: để trong tủ lạnh." },
    { id: "e26-6", num: 6, part: "I", qtype: "mcq", prompt: "Claire: I haven’t had any revision for the English exam.\nTeacher: I think you should start now, _____ it will be too late.", options: ["and", "nor", "so", "or"], correctIndex: 3, solution: "**or** = nếu không thì (cảnh báo)." },
    { id: "e26-7", num: 7, part: "I", qtype: "mcq", prompt: "Thomas: Have you ever visited the Museum of Fine Arts?\nDaisy: Yes, I _____ there with my classmates last summer.", options: ["go", "am going", "went", "have been"], correctIndex: 2, solution: "Có dấu hiệu *last summer* → chia quá khứ đơn **went**." },
    { id: "e26-8", num: 8, part: "I", qtype: "mcq", prompt: "Khoa: The new metro system in Ho Chi Minh City is useful.\nThanh: It is. It reduces _____.", options: ["traffic jams", "power cuts", "building sites", "road signs"], correctIndex: 0, solution: "Hệ thống metro giúp giảm **traffic jams** (kẹt xe)." },
    { id: "e26-9", num: 9, part: "I", qtype: "mcq", prompt: "Jack: What’s your cousin like?\nSarah: He’s _____. He always tells the truth.", options: ["careful", "noisy", "honest", "busy"], correctIndex: 2, solution: "*always tells the truth* → **honest** (trung thực)." },
    { id: "e26-10", num: 10, part: "I", qtype: "mcq", prompt: "Salesman: This smart watch has features _____ can track your sleep pattern and heart rate.\nCustomer: That sounds wonderful! How much is it?", options: ["who", "whom", "that", "whose"], correctIndex: 2, solution: "Thay thế cho danh từ chỉ vật *features* làm chủ ngữ → **that**." },
    { id: "e26-11", num: 11, part: "I", qtype: "mcq", prompt: "Anh: You should watch English movies without _____ to improve your listening skills.\nNam: Oh, thanks for your advice.", options: ["themes", "subtitles", "lyrics", "details"], correctIndex: 1, solution: "Xem phim không có **subtitles** (phụ đề) giúp luyện nghe." },
    { id: "e26-12", num: 12, part: "I", qtype: "mcq", prompt: "Han: A cleaning robot is really _____ for family life.\nNhien: I totally agree, but it’s rather expensive, isn’t it?", options: ["convenient", "stressful", "dangerous", "talkative"], correctIndex: 0, solution: "Robot lau nhà rất **convenient** (tiện lợi)." },
    { id: "e26-13", num: 13, part: "I", qtype: "mcq", prompt: "Linda: _____\nJimmy: I’ve got a terrible stomachache.", options: ["What are you doing?", "What’s the matter with you?", "What’s your plan for the weekend?", "What are you up to?"], correctIndex: 1, solution: "Hỏi thăm sức khỏe → **What’s the matter with you?**" },
    { id: "e26-14", num: 14, part: "I", qtype: "mcq", prompt: "David: Would you like another cup of tea?\nDennis: _____. I have had enough already.", options: ["No problem", "Sure", "Yes, please", "No, thanks"], correctIndex: 3, solution: "Từ chối lịch sự lời mời (*I have had enough*) → **No, thanks**." },
    { id: "e26-15", num: 15, part: "II", qtype: "mcq", prompt: "What does the sign say?", signImage: "/exams/signs/e26-15.png", options: ["You should not use batteries here.", "You must not use electricity for charging devices.", "E-cigarettes are not allowed here.", "All electronic devices are banned."], correctIndex: 2, solution: "Biển cấm thuốc lá điện tử → **E-cigarettes are not allowed here.**" },
    { id: "e26-16", num: 16, part: "II", qtype: "mcq", prompt: "What does the notice tell us?", signImage: "/exams/signs/e26-16.png", options: ["Some items in this store will soon be free of charge.", "It’s possible to get cheap items in this shop now.", "The special sales will last for 14 days.", "You can buy only two items at half price tomorrow."], correctIndex: 2, solution: "*two weeks* = **14 days**." },
    { id: "e26-17", num: 17, part: "III", qtype: "mcq", prompt: "Blank (17):", options: ["appearing", "appear", "to appear", "appeared"], correctIndex: 1, solution: "Cấu trúc **make + O + V (bare)** → **appear**." },
    { id: "e26-18", num: 18, part: "III", qtype: "mcq", prompt: "Blank (18):", options: ["bigger", "deeper", "harder", "easier"], correctIndex: 3, solution: "AI giúp deepfake chân thực hơn, rẻ hơn và **easier** (dễ) lan truyền hơn." },
    { id: "e26-19", num: 19, part: "III", qtype: "mcq", prompt: "Blank (19):", options: ["When", "That", "While", "Though"], correctIndex: 0, solution: "**When** a deepfake is released = Khi một video deepfake được phát tán." },
    { id: "e26-20", num: 20, part: "III", qtype: "mcq", prompt: "Blank (20):", options: ["way", "style", "fame", "form"], correctIndex: 2, solution: "Làm tổn hại danh tiếng của ai → **damage a person’s fame**." },
    { id: "e26-21", num: 21, part: "III", qtype: "mcq", prompt: "Blank (21):", options: ["in", "for", "on", "with"], correctIndex: 2, solution: "Cụm **have a bad effect on** (có tác động xấu lên)." },
    { id: "e26-22", num: 22, part: "III", qtype: "mcq", prompt: "Blank (22):", options: ["Luckily", "Dangerously", "Hopefully", "Traditionally"], correctIndex: 1, solution: "Ý tiêu cực (khiến công chúng nghi ngờ cả thông tin thật) → **Dangerously**." },
    { id: "e26-23", num: 23, part: "IV", qtype: "mcq", prompt: "[True / False] Pitons are equipment which hikers use.", options: ["True", "False"], correctIndex: 1, solution: "**False** — Đoạn 1: *mountain hiking, not climbing... using feet, not ropes or pitons*." },
    { id: "e26-24", num: 24, part: "IV", qtype: "mcq", prompt: "[True / False] The writer started his Cliff Trail hike from the bottom of the Mansfield.", options: ["True", "False"], correctIndex: 1, solution: "**False** — Đoạn 2: *Cliff Trail starts near the top, so I took a van up there*." },
    { id: "e26-25", num: 25, part: "IV", qtype: "mcq", prompt: "[True / False] The writer and the guide went down, up, and straight across the side of the mountain.", options: ["True", "False"], correctIndex: 0, solution: "**True** — Đoạn 3: *climbed down wooden ladders, passed up rock faces, and crossed the side of the mountain*." },
    { id: "e26-26", num: 26, part: "IV", qtype: "mcq", prompt: "[True / False] The writer and the guide reached the summit in the afternoon.", options: ["True", "False"], correctIndex: 0, solution: "**True** — Đoạn 4: *reached the summit around 3 p.m.* (buổi chiều)." },
    { id: "e26-27", num: 27, part: "IV", qtype: "mcq", prompt: "What is the best title of the passage?", options: ["Mount Mansfield – the Highest Peak of Vermont", "Great Help from Local Guides", "Mountain Climbing – A Risky Sport", "Cliff Trail – The Hike of A Lifetime"], correctIndex: 3, solution: "**Cliff Trail – The Hike of A Lifetime** bao quát toàn bài." },
    { id: "e26-28", num: 28, part: "IV", qtype: "mcq", prompt: "What were the writer’s feelings during the hike?", options: ["fear and excitement", "worry and regret", "annoyance and boredom", "fun and tiredness"], correctIndex: 0, solution: "Đoạn 3: *I was both scared and excited* → **fear and excitement**." },
    { id: "e26-29", num: 29, part: "V", qtype: "input", baseWord: "globe", prompt: "The world is becoming a ________ village thanks to communication technology.", answer: "global", solution: "Cụm **global village** = ngôi làng toàn cầu." },
    { id: "e26-30", num: 30, part: "V", qtype: "input", baseWord: "entertain", prompt: "We are looking forward to ________ the audience with our impressive variety show.", answer: "entertaining", solution: "*look forward to + V-ing* → **entertaining**." },
    { id: "e26-31", num: 31, part: "V", qtype: "input", baseWord: "patience", prompt: "The old lady was ________ enough to wait for her turn at the busy bank.", answer: "patient", solution: "Sau *was* trước *enough* cần tính từ → **patient**." },
    { id: "e26-32", num: 32, part: "V", qtype: "input", baseWord: "exhibit", prompt: "The virtual ________ has taken place since May 19th, 2026.", answer: "exhibition", solution: "Sau *The virtual* cần danh từ → **exhibition** (triển lãm)." },
    { id: "e26-33", num: 33, part: "V", qtype: "input", baseWord: "legal", prompt: "Some music-streaming platforms have ________ published songs without permission.", answer: "illegally", solution: "*without permission* + bổ nghĩa động từ *published* → **illegally** (bất hợp pháp)." },
    { id: "e26-34", num: 34, part: "V", qtype: "input", baseWord: "explore", prompt: "In the 19th century, many ________ made great discoveries which changed the world knowledge.", answer: "explorers", solution: "Sau *many* cần danh từ chỉ người số nhiều → **explorers** (các nhà thám hiểm)." },
    { id: "e26-35", num: 35, part: "VI", qtype: "input", prompt: "I'm trying to ___________________________________ of staying up too late.", answer: "break the habit", solution: "Theo mục từ **habit**: *break the habit of doing something* (từ bỏ thói quen)." },
    { id: "e26-36", num: 36, part: "VI", qtype: "input", prompt: "Your ___________________________________ play an important role in body weight control.", answer: "eating habits", solution: "Động từ *play* số nhiều → chủ ngữ số nhiều **eating habits** (thói quen ăn uống)." },
    { id: "e26-37", num: 37, part: "VII", qtype: "input", rewritePrefix: "Brenda wishes she", prompt: "Brenda doesn’t have her own locker at school, and she really wants to have one.", answer: "had her own locker at school", acceptedAnswers: ["had her own locker at school.", "could have her own locker at school"], solution: "Câu ước ở hiện tại (trái với *doesn't have*) → **had her own locker at school**." },
    { id: "e26-38", num: 38, part: "VII", qtype: "input", rewritePrefix: "Lucie doesn’t mind", prompt: "It doesn’t matter to Lucie to help her friends with exercises after class.", answer: "helping her friends with exercises after class", solution: "*don't mind + V-ing* → **helping her friends with exercises after class**." },
    { id: "e26-39", num: 39, part: "VII", qtype: "input", rewritePrefix: "The shop has run", prompt: "There are no roses left in the shop.", answer: "out of roses", solution: "Cụm **run out of something** (hết sạch thứ gì) → **out of roses**." },
    { id: "e26-40", num: 40, part: "VII", qtype: "input", rewritePrefix: "Although the project", prompt: "Despite the practicality of the project, nobody wanted to carry it out.", answer: "was practical, nobody wanted to carry it out", acceptedAnswers: ["is practical, nobody wanted to carry it out"], solution: "*Despite + N* → *Although + S + V* (quá khứ *wanted*) → **was practical, nobody wanted to carry it out**." },
  ],
};

/* ==================== 2. ĐỀ THI TUYỂN SINH 10 TP.HCM 2025 – 2026 ==================== */

const EXAM_2025: RealEnglishExam = {
  id: "anh-ts10-2025",
  yearLabel: "2025–2026",
  title: "Đề thi Tuyển sinh 10 TP.HCM — 2025–2026",
  subtitle: "Đề thi chính thức năm học 2025–2026 · Môn Tiếng Anh (40 câu)",
  badge: "Năm học 2025–2026",
  durationMinutes: 90,
  sections: [
    { part: "I", title: "Part I. Choose the best answer", points: "3.5 pts", instruction: "Questions 1–14: Choose A, B, C or D." },
    { part: "II", title: "Part II. Signs & Notices", points: "0.5 pt", instruction: "Questions 15–16: Look at the sign or notice." },
    {
      part: "III",
      title: "Part III. Cloze Passage",
      points: "1.5 pts",
      passage:
        "Dear Mai,\nI hope this letter finds you well. Thanks to your lovely letter, which advised me to do something (17) ______ a hobby but still beneficial for others in the community, I’m delighted to let you know that I have (18) ______ the school cooking club. Now I cook meals for old people in our neighborhood every Friday. We usually make simple dishes such as rice, soup, fish, and vegetables. We also come to the homes of those who find it difficult to go out and about and give them the fresh food. (19) ______ the elderly who live alone feel very happy to see us.\n\nI love their smiles when they receive the meals. They often share their favorite (20) ______, which helps us enrich our offered menu. Sometimes, we even sing songs together to create a joyful atmosphere.\n\nI enjoy talking with them and (21) ______ to their stories. Interestingly, they are willing to tell us about their families and how optimistic they are about their grandchildren’s future. It’s always great to help others and learn kindness. I know you are doing the same thing at your school too. Let’s both try to make our community (22) ______!\nLove,\nLan",
    },
    {
      part: "IV",
      title: "Part IV. Reading Comprehension",
      points: "1.5 pts",
      passage:
        "Today, many teenagers are attracted to screen-based activities such as online games, social media or web surfing. But if they haven’t tried playing a sport yet, now is the perfect time to give it a try!\n\nPlaying sports offers numerous benefits for teenagers, both physically and mentally. It helps them stay healthy by keeping their bodies active. Physical activities make teens’ hearts stronger and give them more energy. Sports help the brain work better, so teens can focus and learn more easily at school. Through sports, teens develop teamwork and sportsmanship. Team sports teach them that the team’s success depends on how well the players work together. They learn to prioritise the team’s interests over their own. Good discipline is also important. It is a key to doing well at school – it’s useful in everyday life too. Moreover, sports help teens manage their everyday life so they can become more organized and responsible. Also, playing sports is a great way to reduce stress. Spending time with friends while playing sports makes teens feel happier and socially connected.\n\nTo conclude, playing sports helps teenagers be physically fitter, think more positively, and build better relationships. Therefore, teenagers should take up a sport today!",
    },
    { part: "V", title: "Part V. Word Form", points: "1.5 pts" },
    {
      part: "VI",
      title: "Part VI. Dictionary Entry",
      points: "0.5 pt",
      dictEntry: {
        word: "provide",
        phonetic: "/prəˈvaɪd/",
        pos: "verb",
        definitions: [
          {
            meaning: "1. to give something to somebody or make it available for them to use (SYNONYM: supply)",
            examples: [
              "Please **provide** the following **information**.",
              "The exhibition **provides an opportunity** for local artists to show their work.",
              "She did not **provide any evidence** to substantiate the claims.",
              "We are here to **provide a service** for the public.",
              "We **provide financial support** to low-income families.",
            ],
          },
        ],
      },
    },
    { part: "VII", title: "Part VII. Sentence Transformation", points: "1.0 pt" },
  ],
  questions: [
    { id: "e25-1", num: 1, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["delay**ed**", "frighten**ed**", "remember**ed**", "attack**ed**"], correctIndex: 3, solution: "attacked đọc /-t/; các từ còn lại đọc /-d/." },
    { id: "e25-2", num: 2, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["pl**a**ne", "tr**a**ining", "l**a**ck", "t**a**ble"], correctIndex: 2, solution: "lack đọc /æ/; các từ còn lại đọc /eɪ/." },
    { id: "e25-3", num: 3, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["answer", "repeat", "surprise", "decide"], correctIndex: 0, solution: "answer nhấn âm 1; các từ còn lại nhấn âm 2." },
    { id: "e25-4", num: 4, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["brilliant", "tradition", "dangerous", "serious"], correctIndex: 1, solution: "tradition nhấn âm 2; các từ còn lại nhấn âm 1." },
    { id: "e25-5", num: 5, part: "I", qtype: "mcq", prompt: "Henry: I have found some difficult words in this reading passage!\nSophy: You should __________ in the dictionary for their meanings.", options: ["look them for", "look them up", "look them at", "look them on"], correctIndex: 1, solution: "**look up**: tra từ trong từ điển." },
    { id: "e25-6", num: 6, part: "I", qtype: "mcq", prompt: "Tony: When do people celebrate Father’s Day in America?\nJane: It is annually celebrated ________ the third Sunday of June.", options: ["on", "in", "at", "from"], correctIndex: 0, solution: "Dùng **on** trước ngày/thứ cụ thể." },
    { id: "e25-7", num: 7, part: "I", qtype: "mcq", prompt: "Minh: Have you ever been to Hanoi?\nHoang: Yes, I __________ there last year with my family.", options: ["go", "am going", "went", "have gone"], correctIndex: 2, solution: "Có *last year* → quá khứ đơn **went**." },
    { id: "e25-8", num: 8, part: "I", qtype: "mcq", prompt: "Duy: Which place is usually favored for photo shooting, the mountain or the sea?\nKhang: I _______ the mountain. The views there are often amazing!", options: ["like more", "prefer", "love more", "dislike"], correctIndex: 1, solution: "**prefer + N**: thích hơn." },
    { id: "e25-9", num: 9, part: "I", qtype: "mcq", prompt: "Jack: Did everything go well with your presentation yesterday?\nLucy: I had prepared everything carefully, __________ the projector didn’t work, unfortunately.", options: ["because", "so", "although", "but"], correctIndex: 3, solution: "Hai mệnh đề tương phản nối bằng **but**." },
    { id: "e25-10", num: 10, part: "I", qtype: "mcq", prompt: "Ms Mai: What’s your favorite holiday destination, Lan?\nMs Lan: I love a town or city ______ has quiet streets and a lot of museums.", options: ["who", "whom", "that", "whose"], correctIndex: 2, solution: "Thay thế danh từ chỉ nơi chốn/vật làm chủ ngữ → **that**." },
    { id: "e25-11", num: 11, part: "I", qtype: "mcq", prompt: "Mark: Hey, Alice! You look really happy today. What’s going on?\nAlice: Hi, Mark! I’m so __________ about our school trip this Saturday.", options: ["amazed", "confused", "worried", "excited"], correctIndex: 3, solution: "**be excited about**: hào hứng về." },
    { id: "e25-12", num: 12, part: "I", qtype: "mcq", prompt: "John: What’s the weather like today?\nSam: It’s sunny and warm – a perfect day ___ a walk!", options: ["for", "on", "in", "through"], correctIndex: 0, solution: "**a perfect day for a walk**." },
    { id: "e25-13", num: 13, part: "I", qtype: "mcq", prompt: "Danny: Are you free after work? Shall we do some shopping together?\nEmma: __________", options: ["Oh, I need to buy something. Let’s do it!", "I’m not sure. Don’t worry about the time.", "Perfect! I can’t make it for this evening.", "OK, have a good time there"], correctIndex: 0, solution: "Đồng ý đi mua sắm → đáp án **A**." },
    { id: "e25-14", num: 14, part: "I", qtype: "mcq", prompt: "Anna: ________\nBen: It starts at 7:15 pm. Don’t be late!", options: ["How long does the film last?", "We’re arriving there at 7:15, aren’t we?", "What time does the movie start?", "When did you reach the theatre yesterday?"], correctIndex: 2, solution: "Hỏi giờ bắt đầu → **What time does the movie start?**" },
    { id: "e25-15", num: 15, part: "II", qtype: "mcq", prompt: "What does the sign say?", signImage: "/exams/signs/e25-15.png", options: ["You are not allowed to jump into the water", "You must be careful when jumping up and down", "Jumping into the water alone is great fun", "Before you jump into the water, ask for help"], correctIndex: 0, solution: "Biển cấm nhảy xuống nước → đáp án **A**." },
    { id: "e25-16", num: 16, part: "II", qtype: "mcq", prompt: "What does the notice tell us?", signImage: "/exams/signs/e25-16.png", options: ["You buy milk tea and get a free cookie every day", "Milk tea and cookies are always free on Tuesday", "You will get a free cookie when you buy milk tea on Tuesday", "You get milk tea and a cookie for 35,000 VND every day"], correctIndex: 2, solution: "*get A FREE cookie every Tuesday* khi mua trà sữa." },
    { id: "e25-17", num: 17, part: "III", qtype: "mcq", prompt: "Blank (17):", options: ["on", "as", "with", "like"], correctIndex: 1, solution: "**as a hobby**: như một sở thích." },
    { id: "e25-18", num: 18, part: "III", qtype: "mcq", prompt: "Blank (18):", options: ["got", "listed", "joined", "taken"], correctIndex: 2, solution: "**joined the school cooking club**: tham gia CLB nấu ăn." },
    { id: "e25-19", num: 19, part: "III", qtype: "mcq", prompt: "Blank (19):", options: ["Some of", "Some", "A lot", "Few"], correctIndex: 0, solution: "Trước *the elderly* dùng **Some of**." },
    { id: "e25-20", num: 20, part: "III", qtype: "mcq", prompt: "Blank (20):", options: ["cookers", "travels", "pastimes", "recipes"], correctIndex: 3, solution: "Chia sẻ **recipes** (công thức nấu ăn) giúp làm phong phú thực đơn." },
    { id: "e25-21", num: 21, part: "III", qtype: "mcq", prompt: "Blank (21):", options: ["learning", "hearing", "listening", "finding"], correctIndex: 2, solution: "**listening to** their stories." },
    { id: "e25-22", num: 22, part: "III", qtype: "mcq", prompt: "Blank (22):", options: ["harder", "better", "worse", "weaker"], correctIndex: 1, solution: "Làm cộng đồng **better** (tốt đẹp hơn)." },
    { id: "e25-23", num: 23, part: "IV", qtype: "mcq", prompt: "[True / False] A lot of young boys and girls are now fond of online activities.", options: ["True", "False"], correctIndex: 0, solution: "**True** — Đoạn 1: *many teenagers are attracted to screen-based activities*." },
    { id: "e25-24", num: 24, part: "IV", qtype: "mcq", prompt: "[True / False] Sports have some bad effects on teen’s concentration in class.", options: ["True", "False"], correctIndex: 1, solution: "**False** — *Sports help the brain work better, so teens can focus and learn more easily*." },
    { id: "e25-25", num: 25, part: "IV", qtype: "mcq", prompt: "[True / False] Playing sports is stressful because of its competition.", options: ["True", "False"], correctIndex: 1, solution: "**False** — *playing sports is a great way to reduce stress*." },
    { id: "e25-26", num: 26, part: "IV", qtype: "mcq", prompt: "[True / False] Building relationships is one of the benefits of playing sports.", options: ["True", "False"], correctIndex: 0, solution: "**True** — Đoạn cuối: *build better relationships*." },
    { id: "e25-27", num: 27, part: "IV", qtype: "mcq", prompt: "What is the main idea of the passage?", options: ["The negative side of screen-based activities", "The benefits of playing sports for teens", "The effectiveness of time management in sports", "Teenagers’ responsibilities in society"], correctIndex: 1, solution: "Bài nói về lợi ích của thể thao đối với thanh thiếu niên." },
    { id: "e25-28", num: 28, part: "IV", qtype: "mcq", prompt: "Which of the following is NOT mentioned in the text?", options: ["Having a balanced diet makes teenagers much healthier", "Playing sports improves teens’ focus on their schoolwork", "Sports help teens develop both physically and mentally", "Playing with friends through games is quite relaxing"], correctIndex: 0, solution: "Bài không hề nhắc đến chế độ ăn uống cân bằng (*balanced diet*)." },
    { id: "e25-29", num: 29, part: "V", qtype: "input", baseWord: "ATTRACT", prompt: "The amusement park is a popular ______________________ for children in summer.", answer: "attraction", solution: "Sau tính từ *popular* cần danh từ → **attraction**." },
    { id: "e25-30", num: 30, part: "V", qtype: "input", baseWord: "PLEASE", prompt: "They are glad to move into a new house with ______________________ surroundings.", answer: "pleasant", solution: "Trước danh từ *surroundings* cần tính từ → **pleasant** (dễ chịu)." },
    { id: "e25-31", num: 31, part: "V", qtype: "input", baseWord: "PREPARE", prompt: "To have a successful gala, we spent weeks ______________________ for the music performances.", answer: "preparing", solution: "*spend time + V-ing* → **preparing**." },
    { id: "e25-32", num: 32, part: "V", qtype: "input", baseWord: "AMAZE", prompt: "______________________, the new employee finished the project ahead of schedule.", answer: "Amazingly", solution: "Đầu câu trước dấu phẩy cần trạng từ → **Amazingly**." },
    { id: "e25-33", num: 33, part: "V", qtype: "input", baseWord: "SCIENCE", prompt: "The students had a beneficial meeting with leading _____________________ on conservation.", answer: "scientists", solution: "Gặp gỡ các nhà khoa học hàng đầu → **scientists**." },
    { id: "e25-34", num: 34, part: "V", qtype: "input", baseWord: "DAMAGE", prompt: "Climate change has caused ______________________ storms around the world.", answer: "damaging", solution: "Tính từ bổ nghĩa *storms* → **damaging** (gây thiệt hại)." },
    { id: "e25-35", num: 35, part: "VI", qtype: "input", prompt: "Volunteers are ready to __________________________________ about how to get to the museum.", answer: "provide information", acceptedAnswers: ["provide the information"], solution: "Theo mục từ **provide**: **provide information**." },
    { id: "e25-36", num: 36, part: "VI", qtype: "input", prompt: "The summer program __________________________________ for learners to better their English skills.", answer: "provides an opportunity", solution: "Theo mục từ **provide**: **provides an opportunity**." },
    { id: "e25-37", num: 37, part: "VII", qtype: "input", rewritePrefix: "Our car broke", prompt: "Something went wrong with our car on the way to the beach.", answer: "down on the way to the beach", solution: "**break down** = bị hỏng xe." },
    { id: "e25-38", num: 38, part: "VII", qtype: "input", rewritePrefix: "Unless he", prompt: "If he doesn’t catch the first metro, he will be late for the conference.", answer: "catches the first metro, he will be late for the conference", solution: "*Unless = If... not* → động từ chia số ít **catches**." },
    { id: "e25-39", num: 39, part: "VII", qtype: "input", rewritePrefix: "She hasn’t", prompt: "The last time she wrote to her grandparents was last April.", answer: "written to her grandparents since last April", solution: "*The last time + V2... was...* → *hasn't + V3... since...*." },
    { id: "e25-40", num: 40, part: "VII", qtype: "input", rewritePrefix: "It was such", prompt: "The weather was so awful that we couldn’t go picnicking as planned.", answer: "awful weather that we couldn't go picnicking as planned", acceptedAnswers: ["awful weather that we couldn’t go picnicking as planned"], solution: "*weather* không đếm được nên không dùng *a/an* → **awful weather that...**" },
  ],
};

/* ==================== 3. ĐỀ THI TUYỂN SINH 10 TP.HCM 2024 – 2025 ==================== */

const EXAM_2024: RealEnglishExam = {
  id: "anh-ts10-2024",
  yearLabel: "2024–2025",
  title: "Đề thi Tuyển sinh 10 TP.HCM — 2024–2025",
  subtitle: "Đề thi năm học 2024–2025 · Môn Tiếng Anh (40 câu)",
  badge: "Năm học 2024–2025",
  durationMinutes: 90,
  sections: [
    { part: "I", title: "Part I. Choose the best answer", points: "3.5 pts" },
    { part: "II", title: "Part II. Signs & Notices", points: "0.5 pt" },
    {
      part: "III",
      title: "Part III. Cloze Passage",
      points: "1.5 pts",
      passage:
        "Da Nang, a famous holiday destination in the center of Vietnam, ranks as one of the best cities that are worth a visit. Beautiful natural landscapes and (17) ____ local people are contributing factors to this city’s recognition. With the blue sea, sandy (18) ____, and spectacular mountains, Da Nang captivates not only domestic but also foreign tourists (19) ____ want to enjoy magnificent scenery. Visiting My Khe Beach and Ba Na Hills, which features the Golden Bridge, is considered a must when you are in Da Nang. In addition, attending Da Nang’s International Fireworks (20) ____ is a memorable experience. With its annual splendid performances, this event is an unforgettable celebration. The local’s hospitality is (21) ____ factor that makes a deep impression (22) ____ visitors.",
    },
    {
      part: "IV",
      title: "Part IV. Reading Comprehension",
      points: "1.5 pts",
      passage:
        "Conserving energy is really important for the environment as well as for your wallets. Doing simple things like turning off lights when you leave a room, unplugging electronics when you are not using them, and using energy-saving devices can help a great deal. You can also use renewable energy sources like solar or wind power to save more energy. Now scientists can convert sunlight directly into electricity, and this energy from the sun offers a clean and abundant source of power that can be harnessed almost anywhere on Earth. Wind farms, both onshore and offshore, have become a familiar sight in many regions, providing a reliable source of renewable power that can help reduce human dependence on fossil fuels and lessen the negative impacts of climate change. When you save energy, you are not just helping the planet, and you are also saving money on your electricity bill. Even small changes in your daily habits can make a big difference over time, which is good for both the Earth and your bank account. Remember, every little bit helps, so let us all do our part to conserve energy and make the world a better place for our future generations.",
    },
    { part: "V", title: "Part V. Word Form", points: "1.5 pts" },
    { part: "VI", title: "Part VI. Rearrange the words", points: "0.5 pt", instruction: "Questions 35–36: Rearrange the words/phrases to make complete sentences." },
    { part: "VII", title: "Part VII. Sentence Transformation", points: "1.0 pt" },
  ],
  questions: [
    { id: "e24-1", num: 1, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["destroy**s**", "control**s**", "predict**s**", "wander**s**"], correctIndex: 2, solution: "predicts đọc /-s/; các từ còn lại đọc /-z/." },
    { id: "e24-2", num: 2, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["l**a**bel", "c**a**mpus", "n**a**tion", "par**a**de"], correctIndex: 1, solution: "a trong campus đọc /æ/; các từ còn lại đọc /eɪ/." },
    { id: "e24-3", num: 3, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["deny", "visit", "behave", "impress"], correctIndex: 1, solution: "visit nhấn âm 1; deny, behave, impress nhấn âm 2." },
    { id: "e24-4", num: 4, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["official", "regular", "violent", "wonderful"], correctIndex: 0, solution: "official nhấn âm 2; các từ còn lại nhấn âm 1." },
    { id: "e24-5", num: 5, part: "I", qtype: "mcq", prompt: "Helen: I've got to help my mom with the housework so I can't go with you tonight.\nTom: What a pity! I wish you __________________ with me.", options: ["goes", "go", "can go", "could go"], correctIndex: 3, solution: "Câu ước ở hiện tại → lùi thì **could go**." },
    { id: "e24-6", num: 6, part: "I", qtype: "mcq", prompt: "Jane: There's a crack in the pipe in my kitchen. What should I do?\nAnnie: You should __________________ a plumber check it tomorrow.", options: ["have", "having", "allow", "allowing"], correctIndex: 0, solution: "Thể sai khiến chủ động **have + sb + V(bare)**." },
    { id: "e24-7", num: 7, part: "I", qtype: "mcq", prompt: "David: I'm interested __________________ geography and science. How about you?\nOlivia: I love Arts and Maths.", options: ["with", "to", "in", "of"], correctIndex: 2, solution: "**interested in**: quan tâm, hứng thú." },
    { id: "e24-8", num: 8, part: "I", qtype: "mcq", prompt: "Marry: Do you still remember our plan for this weekend?\nAnn: We're going to pay a visit to the National Zoo, __________________?", options: ["do we", "don’t we", "aren’t we", "are we"], correctIndex: 2, solution: "Câu hỏi đuôi của *We're going* → **aren't we**." },
    { id: "e24-9", num: 9, part: "I", qtype: "mcq", prompt: "Teacher: Who was absent from class this morning, Peter?\nPeter: Sam was! He didn't come __________________ he was sick.", options: ["so", "but", "because", "though"], correctIndex: 2, solution: "Chỉ nguyên nhân → **because**." },
    { id: "e24-10", num: 10, part: "I", qtype: "mcq", prompt: "Mom: Don't forget _____________ all the lights and fans before you leave home.\nTim: I sure will.", options: ["turning off", "to turn off", "turning on", "to turn on"], correctIndex: 1, solution: "**forget to V**: quên phải làm việc gì (tắt đèn trước khi ra khỏi nhà)." },
    { id: "e24-11", num: 11, part: "I", qtype: "mcq", prompt: "Toanna: Do you know when Nathan will go to the Town Hall?\nSam: I've no idea. What I know is he __________________ two days off.", options: ["has", "going to have", "was having", "had"], correctIndex: 0, solution: "Sự thật ở hiện tại → **has**." },
    { id: "e24-12", num: 12, part: "I", qtype: "mcq", prompt: "Daisy: What a __________________ painting!\nMike: Thanks. Maybe it's the best I've drawn.", options: ["terrific", "terrible", "silly", "useless"], correctIndex: 0, solution: "**terrific** = tuyệt vời." },
    { id: "e24-13", num: 13, part: "I", qtype: "mcq", prompt: "Emma: Why don’t we hold a farewell party for Jane?\nDaisy: __________________.", options: ["You’re welcome.", "That sounds great!", "Don’t worry about it.", "Go ahead."], correctIndex: 1, solution: "Đáp lại lời đề nghị → **That sounds great!**" },
    { id: "e24-14", num: 14, part: "I", qtype: "mcq", prompt: "Phil: “May I ask you something?”\nMark: “__________________”", options: ["No, thanks.", "Don’t mention it.", "Of course. You can.", "I completely agree."], correctIndex: 2, solution: "Đồng ý cho phép hỏi → **Of course. You can.**" },
    { id: "e24-15", num: 15, part: "II", qtype: "mcq", prompt: "What does the sign say?", signImage: "/exams/signs/e24-15.png", options: ["Throw all waste paper into the toilet", "Take out paper from the toilet", "Don’t throw any kind of trash into the toilet", "Don’t leave the toilet dirty after use"], correctIndex: 2, solution: "Không được vứt rác vào bồn cầu → **C**." },
    { id: "e24-16", num: 16, part: "II", qtype: "mcq", prompt: "What does the sign say?", signImage: "/exams/signs/e24-16.png", options: ["You have to book in advance to eat at PR", "You mustn’t book beforehand to eat at PR", "You can eat at PR without calling", "You are requested to eat at PR"], correctIndex: 0, solution: "*Booking is requested* = cần đặt bàn trước → **A**." },
    { id: "e24-17", num: 17, part: "III", qtype: "mcq", prompt: "Blank (17):", options: ["strange", "friendly", "angry", "disastrous"], correctIndex: 1, solution: "Người dân địa phương thân thiện → **friendly**." },
    { id: "e24-18", num: 18, part: "III", qtype: "mcq", prompt: "Blank (18):", options: ["pools", "buildings", "beaches", "spaces"], correctIndex: 2, solution: "**sandy beaches**: bãi biển cát trắng." },
    { id: "e24-19", num: 19, part: "III", qtype: "mcq", prompt: "Blank (19):", options: ["whose", "whom", "which", "who"], correctIndex: 3, solution: "Thay thế *tourists* (người) làm chủ ngữ → **who**." },
    { id: "e24-20", num: 20, part: "III", qtype: "mcq", prompt: "Blank (20):", options: ["festival", "experiment", "flight", "adventure"], correctIndex: 0, solution: "Lễ hội pháo hoa quốc tế → **Fireworks festival**." },
    { id: "e24-21", num: 21, part: "III", qtype: "mcq", prompt: "Blank (21):", options: ["the other", "other", "another", "each other"], correctIndex: 2, solution: "Trước danh từ đếm được số ít *factor* → **another**." },
    { id: "e24-22", num: 22, part: "III", qtype: "mcq", prompt: "Blank (22):", options: ["in", "into", "for", "on"], correctIndex: 3, solution: "**make a deep impression on** somebody." },
    { id: "e24-23", num: 23, part: "IV", qtype: "mcq", prompt: "[True / False] Saving energy is unnecessary for the environment.", options: ["True", "False"], correctIndex: 1, solution: "**False** — Câu 1: *Conserving energy is really important for the environment*." },
    { id: "e24-24", num: 24, part: "IV", qtype: "mcq", prompt: "[True / False] Unplugging electronics when they are not in use helps save money.", options: ["True", "False"], correctIndex: 0, solution: "**True** — Bài nêu rõ việc này giúp bảo vệ môi trường và tiết kiệm tiền." },
    { id: "e24-25", num: 25, part: "IV", qtype: "mcq", prompt: "[True / False] Solar energy is difficult to get and it is limited source of power.", options: ["True", "False"], correctIndex: 1, solution: "**False** — *an abundant source of power that can be harnessed almost anywhere*." },
    { id: "e24-26", num: 26, part: "IV", qtype: "mcq", prompt: "[True / False] Making small changes in our daily habits leads to a great number of benefits.", options: ["True", "False"], correctIndex: 0, solution: "**True** — *Even small changes in your daily habits can make a big difference... good for both the Earth and your bank account*." },
    { id: "e24-27", num: 27, part: "IV", qtype: "mcq", prompt: "What does the word “them” refer to?", options: ["lights", "electronics", "devices", "wallets"], correctIndex: 1, solution: "*unplugging electronics when you are not using **them*** → **electronics**." },
    { id: "e24-28", num: 28, part: "IV", qtype: "mcq", prompt: "What is the main idea of the paragraph?", options: ["You have to change your daily habits", "Scientists are finding more types of energy", "Let’s save energy for a better world", "We live in an energetic and beautiful world"], correctIndex: 2, solution: "Chủ đề chính: hãy tiết kiệm năng lượng vì một thế giới tốt đẹp hơn." },
    { id: "e24-29", num: 29, part: "V", qtype: "input", baseWord: "PREPARE", prompt: "Food ___________________________ is necessary for a camping trip.", answer: "preparation", solution: "Cụm danh từ **Food preparation** (việc chuẩn bị thức ăn)." },
    { id: "e24-30", num: 30, part: "V", qtype: "input", baseWord: "EXPERIENCE", prompt: "Mr. Tam is a well-qualified and ___________________________ teacher.", answer: "experienced", solution: "Tính từ **experienced** (có kinh nghiệm)." },
    { id: "e24-31", num: 31, part: "V", qtype: "input", baseWord: "BEAUTY", prompt: "We need to ___________________________ our house to welcome the new year.", answer: "beautify", solution: "Sau *need to* cần động từ → **beautify** (làm đẹp)." },
    { id: "e24-32", num: 32, part: "V", qtype: "input", baseWord: "EFFECT", prompt: "___________________________ communication is essential to better mutual understanding.", answer: "Effective", solution: "Trước danh từ *communication* cần tính từ → **Effective**." },
    { id: "e24-33", num: 33, part: "V", qtype: "input", baseWord: "ASSIST", prompt: "Thanks to my dad’s ___________________________, I now feel confident for the coming contest.", answer: "assistance", solution: "Sau sở hữu cách *dad's* cần danh từ → **assistance**." },
    { id: "e24-34", num: 34, part: "V", qtype: "input", baseWord: "SUCCEED", prompt: "She ___________________________ passed the test without having any difficulties.", answer: "successfully", solution: "Bổ nghĩa động từ *passed* cần trạng từ → **successfully**." },
    { id: "e24-35", num: 35, part: "VI", qtype: "input", prompt: "Rearrange: Every one of us / our beloved leader / set by Uncle Ho, / should follow the example /./", answer: "Every one of us should follow the example set by Uncle Ho, our beloved leader.", acceptedAnswers: ["every one of us should follow the example set by uncle ho, our beloved leader"], solution: "**Every one of us should follow the example set by Uncle Ho, our beloved leader.**" },
    { id: "e24-36", num: 36, part: "VI", qtype: "input", prompt: "Rearrange: Studying abroad / opportunities to learn / gives students / about different cultures /./", answer: "Studying abroad gives students opportunities to learn about different cultures.", acceptedAnswers: ["studying abroad gives students opportunities to learn about different cultures"], solution: "**Studying abroad gives students opportunities to learn about different cultures.** (Lưu ý: file gốc dư cụm *the forest* do lỗi đánh máy.)" },
    { id: "e24-37", num: 37, part: "VII", qtype: "input", rewritePrefix: "The children are keen", prompt: "The children like making models of animals in their free time.", answer: "on making models of animals in their free time", solution: "**be keen on + V-ing** = thích làm gì." },
    { id: "e24-38", num: 38, part: "VII", qtype: "input", rewritePrefix: "If I were", prompt: "I advise you to go to the dentist twice a year.", answer: "you, I would go to the dentist twice a year", acceptedAnswers: ["you i would go to the dentist twice a year"], solution: "Lời khuyên với điều kiện loại 2: **If I were you, I would + V**." },
    { id: "e24-39", num: 39, part: "VII", qtype: "input", rewritePrefix: "It has been", prompt: "She hasn’t participated in a competition for two years.", answer: "two years since she last participated in a competition", acceptedAnswers: ["two years since she participated in a competition"], solution: "**It has been + thời gian + since + S + V2**." },
    { id: "e24-40", num: 40, part: "VII", qtype: "input", rewritePrefix: "Because he", prompt: "Because of his good performance, he was nominated as Singer of The Year.", answer: "performed well, he was nominated as Singer of The Year", acceptedAnswers: ["had a good performance, he was nominated as singer of the year"], solution: "*Because of his good performance* → **Because he performed well**." },
  ],
};

/* ==================== 4. ĐỀ THI TUYỂN SINH 10 TP.HCM 2023 – 2024 ==================== */

const EXAM_2023: RealEnglishExam = {
  id: "anh-ts10-2023",
  yearLabel: "2023–2024",
  title: "Đề thi Tuyển sinh 10 TP.HCM — 2023–2024",
  subtitle: "Đề thi chính thức năm học 2023–2024 · Môn Tiếng Anh (40 câu)",
  badge: "Năm học 2023–2024",
  durationMinutes: 90,
  sections: [
    { part: "I", title: "Part I. Choose the best answer", points: "3.5 pts" },
    { part: "II", title: "Part II. Signs & Notices", points: "0.5 pt" },
    {
      part: "III",
      title: "Part III. Cloze Passage",
      points: "1.5 pts",
      passage:
        "Good morning. Welcome to our Fun Science Program. This week we have received a lot of questions about life on the moon. We have talked to some experts and these are what we have (17) ______ out. There is no water or air on the moon. It is all silent (18) ______ there is no air. Of course, there will be no music, no sounds. There are no rivers and no lakes. At night, it is very cold. The (19) ______ goes down to 151°C below zero. But during the day, it rises to 100°C above zero.\n\nThere are great round holes on the moon. They are called craters. There are more than 30,000 of them. There are also high mountains. The (20) ______ mountains on the moon are about 26,000 feet or 8,000 meters.\n\nAnd here is something very interesting for you (21) ______: on the moon, you weigh one sixth of what you weigh on the earth. If you weigh 50 kilos on the moon, you will weigh only a little more than 8 kilos. You will be able to jump very high, (22) ______ higher than any high jump Olympic champions. You can take very long steps as well. And maybe you won’t sleep very well because one day on the moon lasts two weeks. So, is there life on the moon? I’ll leave the question for you to answer yourselves in the group discussion.",
    },
    {
      part: "IV",
      title: "Part IV. Reading Comprehension",
      points: "1.5 pts",
      passage:
        "Of all the holidays, I think the best is Mother’s Day. It is very special to a rather big family like mine. I realize how much Mother has done for years, and all the wonderful things she has done for her children. So this year Father, my two sisters and I, the only boy in the family, decided to make Mother’s Day a special occasion for our Mother. Father took a holiday from his office; my sisters and I came home from school after lunch. We planned to make it a day just like Christmas. We decorated the house with colorful flowers, candles and a small greeting over the fireplace. Mother usually did so at Christmas by herself. My sisters dressed themselves in their best. Father wore the new tie that Mother had bought for him on his birthday. I was so excited with the idea that I was the person who bought Mother a new silk hat from the money Father had secretly given to me before. We wanted to give Mother a big surprise. We hired a motor car which would take us all for a beautiful drive into the country nearby. Mother rarely had a treat like that. She is busy cooking and cleaning almost all the time. And of course, the country would be so lovely, the driving over miles of greenery in the country would be specially exciting to Mother. Mother deserved them all.",
    },
    { part: "V", title: "Part V. Word Form", points: "1.5 pts" },
    { part: "VI", title: "Part VI. Rearrange the words", points: "0.5 pt" },
    { part: "VII", title: "Part VII. Sentence Transformation", points: "1.0 pt" },
  ],
  questions: [
    { id: "e23-1", num: 1, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["mention**ed**", "consist**ed**", "describ**ed**", "studi**ed**"], correctIndex: 1, solution: "consisted đọc /-ɪd/; các từ còn lại đọc /-d/." },
    { id: "e23-2", num: 2, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["v**i**llage", "l**i**ghting", "l**i**tter", "r**i**ver"], correctIndex: 1, solution: "i trong lighting đọc /aɪ/; các từ còn lại đọc /ɪ/." },
    { id: "e23-3", num: 3, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["refresh", "intend", "excite", "eager"], correctIndex: 3, solution: "eager nhấn âm 1; refresh, intend, excite nhấn âm 2." },
    { id: "e23-4", num: 4, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["happening", "responses", "benefit", "prisoner"], correctIndex: 1, solution: "responses nhấn âm 2; các từ còn lại nhấn âm 1." },
    { id: "e23-5", num: 5, part: "I", qtype: "mcq", prompt: "Student: Innovations in technology are very important.\nTeacher: Sure. They can both save money _____________ conserve the Earth’s resources.", options: ["as", "and", "but", "or"], correctIndex: 1, solution: "Cặp liên từ **both... and...**." },
    { id: "e23-6", num: 6, part: "I", qtype: "mcq", prompt: "Harry: When do the Vietnamese celebrate their Independence Day?\nLan: They celebrate it _____________ September 2nd.", options: ["in", "at", "on", "of"], correctIndex: 2, solution: "Dùng **on** trước ngày cụ thể." },
    { id: "e23-7", num: 7, part: "I", qtype: "mcq", prompt: "David: Which natural _____________ usually occurs in the United States?\nNancy: Tornados quite often strike the nation.", options: ["pollution", "disaster", "extinction", "hurricane"], correctIndex: 1, solution: "**natural disaster**: thiên tai." },
    { id: "e23-8", num: 8, part: "I", qtype: "mcq", prompt: "Thomas: What is the weather like in Ho Chi Minh city in summer?\nTai Nguyen: It’s often hot. The temperatures are normally _____________ 29°C and 38°C.", options: ["from", "at", "between", "into"], correctIndex: 2, solution: "Cặp giới từ **between... and...**." },
    { id: "e23-9", num: 9, part: "I", qtype: "mcq", prompt: "Mike: We’re looking for a talented artist for the music program next month.\nSarah: My friend Anna, _____________ sings folk songs very well, may be suitable.", options: ["who", "whom", "which", "whose"], correctIndex: 0, solution: "Thay thế người (*Anna*) làm chủ ngữ → **who**." },
    { id: "e23-10", num: 10, part: "I", qtype: "mcq", prompt: "Mark: What do you think about your Chemistry teacher?\nHelen: He’s great. He always _____________ his students to do their best.", options: ["encourages", "sends", "lets", "makes"], correctIndex: 0, solution: "**encourage sb to V**: khuyến khích ai làm gì." },
    { id: "e23-11", num: 11, part: "I", qtype: "mcq", prompt: "Dad: How’s Kevin at his new school?\nMom: He has no difficulty making friends and _____________ on pretty well.", options: ["get", "got", "was getting", "is getting"], correctIndex: 3, solution: "Hành động đang diễn ra ở hiện tại → **is getting**." },
    { id: "e23-12", num: 12, part: "I", qtype: "mcq", prompt: "Long: How do artists get ideas for their works?\nKhoa: Dreams might be their source of _____________.", options: ["convenience", "advantage", "inspiration", "entertainment"], correctIndex: 2, solution: "**source of inspiration**: nguồn cảm hứng." },
    { id: "e23-13", num: 13, part: "I", qtype: "mcq", prompt: "David: _____________\nDaisy: Still a little worried about it now, to be honest.", options: ["Good luck in the exam!", "Have a nice weekend!", "Until then, bye bye!", "I’ll be there!"], correctIndex: 0, solution: "Chúc thi tốt trước khi Daisy bày tỏ lo lắng → **A**." },
    { id: "e23-14", num: 14, part: "I", qtype: "mcq", prompt: "Emma: I’m sorry, I was stuck in a traffic jam.\nMark: _____________", options: ["That’s a good idea.", "Yes, you’re right", "I can’t agree with you more.", "That’s OK. We’ve just started."], correctIndex: 3, solution: "Đáp lại lời xin lỗi đến trễ → **D**." },
    { id: "e23-15", num: 15, part: "II", qtype: "mcq", prompt: "What does the sign say?", signImage: "/exams/signs/e23-15.png", options: ["You can’t use water for free here.", "You can’t touch the faucet in use.", "Don’t turn off the water tap.", "Don’t leave the water tap on after use."], correctIndex: 3, solution: "Đừng để vòi nước chảy sau khi dùng → **D**." },
    { id: "e23-16", num: 16, part: "II", qtype: "mcq", prompt: "What does the notice tell us about?", signImage: "/exams/signs/e23-16.png", options: ["Candidates will design their future in 300 words.", "Candidates will talk about their city in the future in 5 hours.", "Candidates will create their future city within 300 minutes.", "Candidates will write about their future city within 300 words."], correctIndex: 3, solution: "Giới hạn 300 từ về chủ đề thành phố tương lai → **D**." },
    { id: "e23-17", num: 17, part: "III", qtype: "mcq", prompt: "Blank (17):", options: ["found", "known", "brought", "learned"], correctIndex: 0, solution: "**find out**: tìm ra, khám phá ra." },
    { id: "e23-18", num: 18, part: "III", qtype: "mcq", prompt: "Blank (18):", options: ["but", "because", "though", "while"], correctIndex: 1, solution: "Giải thích nguyên nhân (vì không có không khí) → **because**." },
    { id: "e23-19", num: 19, part: "III", qtype: "mcq", prompt: "Blank (19):", options: ["temperature", "climate", "weather", "heat"], correctIndex: 0, solution: "Nhiệt độ xuống dưới âm 151°C → **temperature**." },
    { id: "e23-20", num: 20, part: "III", qtype: "mcq", prompt: "Blank (20):", options: ["strongest", "deepest", "highest", "tallest"], correctIndex: 2, solution: "Dùng **highest** cho độ cao của núi." },
    { id: "e23-21", num: 21, part: "III", qtype: "mcq", prompt: "Blank (21):", options: ["knowing", "known", "know", "to know"], correctIndex: 3, solution: "Cấu trúc *something interesting for you **to know***." },
    { id: "e23-22", num: 22, part: "III", qtype: "mcq", prompt: "Blank (22):", options: ["more", "only", "even", "very"], correctIndex: 2, solution: "Nhấn mạnh trước so sánh hơn *higher* → **even**." },
    { id: "e23-23", num: 23, part: "IV", qtype: "mcq", prompt: "[True / False] This is a family with five members.", options: ["True", "False"], correctIndex: 0, solution: "**True** — Bố, mẹ, 2 chị gái và nhân vật 'I' = 5 thành viên." },
    { id: "e23-24", num: 24, part: "IV", qtype: "mcq", prompt: "[True / False] The children stayed at home from school all day to celebrate Mother’s Day.", options: ["True", "False"], correctIndex: 1, solution: "**False** — *came home from school after lunch* (buổi chiều mới về)." },
    { id: "e23-25", num: 25, part: "IV", qtype: "mcq", prompt: "[True / False] The children always helped their Mother to decorate the house for Christmas.", options: ["True", "False"], correctIndex: 1, solution: "**False** — *Mother usually did so at Christmas by herself*." },
    { id: "e23-26", num: 26, part: "IV", qtype: "mcq", prompt: "[True / False] The boy in the family was responsible for buying Mother a silk hat as a gift.", options: ["True", "False"], correctIndex: 0, solution: "**True** — *I was the person who bought Mother a new silk hat*." },
    { id: "e23-27", num: 27, part: "IV", qtype: "mcq", prompt: "The passage is about ___________.", options: ["how the family prepared a Mother’s Day", "what holiday is the best for the family", "how exciting a drive to the country was", "when people celebrate Mother’s Day"], correctIndex: 0, solution: "Bài kể về cách cả gia đình chuẩn bị Ngày của Mẹ." },
    { id: "e23-28", num: 28, part: "IV", qtype: "mcq", prompt: "The Mother in the story ___________.", options: ["took a holiday from the office", "was dressed in her best on Mother’s Day", "is very often busy with housework", "enjoys driving her children to the country"], correctIndex: 2, solution: "*She is busy cooking and cleaning almost all the time* → **C**." },
    { id: "e23-29", num: 29, part: "V", qtype: "input", baseWord: "BENEFIT", prompt: "AI like ChatGPT is believed to be ___________________ in the search of information.", answer: "beneficial", solution: "Sau *to be* cần tính từ → **beneficial** (có lợi)." },
    { id: "e23-30", num: 30, part: "V", qtype: "input", baseWord: "CONTEST", prompt: "Minh Thu, the youngest ___________________, won the special prize for \"Promising Voice\".", answer: "contestant", solution: "Danh từ chỉ người dự thi → **contestant** (thí sinh)." },
    { id: "e23-31", num: 31, part: "V", qtype: "input", baseWord: "HOME", prompt: "The earthquake in Turkey destroyed several villages and many people became ___________________.", answer: "homeless", solution: "**homeless** = vô gia cư." },
    { id: "e23-32", num: 32, part: "V", qtype: "input", baseWord: "NEAR", prompt: "___________________ all buildings in Sweden have been heated by solar energy.", answer: "Nearly", solution: "**Nearly** = gần như." },
    { id: "e23-33", num: 33, part: "V", qtype: "input", baseWord: "CONCLUDE", prompt: "In ___________________, we really need to do something about our neighborhood.", answer: "conclusion", solution: "Cụm **In conclusion** = kết luận lại." },
    { id: "e23-34", num: 34, part: "V", qtype: "input", baseWord: "SURF", prompt: "I spent some time ___________________ because I just didn’t know which website was useful for me.", answer: "surfing", solution: "*spend time + V-ing* → **surfing**." },
    { id: "e23-35", num: 35, part: "VI", qtype: "input", rewritePrefix: "Nuclear power", prompt: "Rearrange: Nuclear power / to our environment / but also dangerous / is not only expensive /.", answer: "is not only expensive but also dangerous to our environment", solution: "**Nuclear power is not only expensive but also dangerous to our environment.**" },
    { id: "e23-36", num: 36, part: "VI", qtype: "input", rewritePrefix: "The host band", prompt: "Rearrange: The host band / a mashup of their hit songs / started off the concert / by presenting /.", answer: "started off the concert by presenting a mashup of their hit songs", solution: "**The host band started off the concert by presenting a mashup of their hit songs.**" },
    { id: "e23-37", num: 37, part: "VII", qtype: "input", rewritePrefix: "If you", prompt: "Change the way you learn vocabulary, and you can improve your English.", answer: "change the way you learn vocabulary, you can improve your English", acceptedAnswers: ["change the way you learn vocabulary you can improve your english"], solution: "Câu điều kiện loại 1: **If you change..., you can...**" },
    { id: "e23-38", num: 38, part: "VII", qtype: "input", rewritePrefix: "Robert suggested that those", prompt: "\"Why don’t we collect those empty bottles for recycling?\" said Robert.", answer: "empty bottles should be collected for recycling", acceptedAnswers: ["empty bottles be collected for recycling"], solution: "Cấu trúc bị động sau *suggest that* → **empty bottles (should) be collected for recycling**." },
    { id: "e23-39", num: 39, part: "VII", qtype: "input", rewritePrefix: "Tom is very lazy,", prompt: "Because Tom is very lazy, he can’t get good marks at school.", answer: "so he can't get good marks at school", acceptedAnswers: ["so he can’t get good marks at school"], solution: "Chuyển *Because* sang **so** chỉ kết quả." },
    { id: "e23-40", num: 40, part: "VII", qtype: "input", rewritePrefix: "Michael is fond", prompt: "Michael loves to play football after school.", answer: "of playing football after school", solution: "**be fond of + V-ing**." },
  ],
};

/* ==================== 5. ĐỀ THI TUYỂN SINH 10 TP.HCM 2022 – 2023 ==================== */

const EXAM_2022: RealEnglishExam = {
  id: "anh-ts10-2022",
  yearLabel: "2022–2023",
  title: "Đề thi Tuyển sinh 10 TP.HCM — 2022–2023",
  subtitle: "Đề thi chính thức năm học 2022–2023 · Môn Tiếng Anh (40 câu)",
  badge: "Năm học 2022–2023",
  durationMinutes: 90,
  sections: [
    { part: "I", title: "Part I. Choose the best answer", points: "3.5 pts" },
    { part: "II", title: "Part II. Signs & Notices", points: "0.5 pt" },
    {
      part: "III",
      title: "Part III. Reading Comprehension",
      points: "1.5 pts",
      passage:
        "Where did your water come from before it arrived in your kitchen? Is your glass of water as new as this morning or as old as the dinosaurs? Is it even older than the dinosaurs? Water on Earth is always moving round and round, like a wheel turning. This is called “the water cycle”, and it has no beginning or end. But to talk about it, we must choose a place to begin. We will start with the oceans, the largest bodies of water on Earth.\n\nIn this part of the cycle, the sun heats the water in the oceans, and then the warm water evaporates into the air. The water in the air eventually comes together to form very large clouds. Wind then moves the clouds over the land. When clouds finally meet cold air, the water comes down in the form of rain or snow.\n\nSome of this rainwater will stay on the land, but most of the water goes down into rivers and streams. Finally, it goes back to the oceans, where the cycle begins again.\n\nThe water cycle is billions of years old. So, think again about how old that water in your cup is! It’s much, much older than you thought.",
    },
    {
      part: "IV",
      title: "Part IV. Cloze Passage",
      points: "1.5 pts",
      passage:
        "My sister Susan and I were in the yard (23) ______ with our neighbors' dog last Saturday afternoon when suddenly the sky turned dark gray. Minutes later, it began to rain heavily, so we ran quickly into the house.\n\nMom asked us to close all the windows. Just as I shut the window in the kitchen, we heard a loud clap of thunder. Dad took us to the (24) ______ and asked us to keep calm. From there, we could hear the strong wind outside. All of (25) ______, my sister was startled by a loud crashing noise and started to cry. We tried to calm her down but she was very scared.\n\nAfter a few minutes, the wind stopped and everything was quiet. We slowly made our way up from the basement. The house was full of glass (26) ______ the broken windows. The real damage was outside though. There were trees on the streets and there were damaged cars all over. Our neighbors were very (27) ______ because they couldn’t find their dog. We (28) ______ everywhere and finally found him behind some bushes. He got wet all over but luckily was unhurt.",
    },
    { part: "V", title: "Part V. Word Form", points: "1.5 pts" },
    { part: "VI", title: "Part VI. Rearrange the words", points: "0.5 pt" },
    { part: "VII", title: "Part VII. Sentence Transformation", points: "1.0 pt" },
  ],
  questions: [
    { id: "e22-1", num: 1, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["n**a**tional", "n**a**tural", "c**a**rry", "pl**a**ne"], correctIndex: 3, solution: "a trong plane đọc /eɪ/; các từ còn lại đọc /æ/." },
    { id: "e22-2", num: 2, part: "I", qtype: "mcq", prompt: "Which word has the underlined part pronounced differently from that of the others?", options: ["innovat**ed**", "mend**ed**", "receiv**ed**", "celebrat**ed**"], correctIndex: 2, solution: "received đọc /-d/; các từ còn lại đọc /-ɪd/." },
    { id: "e22-3", num: 3, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["destruction", "mechanic", "interview", "environment"], correctIndex: 2, solution: "interview nhấn âm 1; các từ còn lại nhấn âm 2." },
    { id: "e22-4", num: 4, part: "I", qtype: "mcq", prompt: "Which word has a different stress pattern from that of the others?", options: ["littering", "measure", "rubbish", "prevent"], correctIndex: 3, solution: "prevent nhấn âm 2; các từ còn lại nhấn âm 1." },
    { id: "e22-5", num: 5, part: "I", qtype: "mcq", prompt: "\"Let's congratulate Nam __________________ his excellent academic achievement,\" said the teacher.", options: ["to", "of", "on", "in"], correctIndex: 2, solution: "**congratulate sb on sth**: chúc mừng ai về điều gì." },
    { id: "e22-6", num: 6, part: "I", qtype: "mcq", prompt: "Our school celebrated Children's Day __________________ June 19 two weeks ago.", options: ["on", "in", "at", "to"], correctIndex: 0, solution: "Dùng **on** trước ngày cụ thể." },
    { id: "e22-7", num: 7, part: "I", qtype: "mcq", prompt: "Nam: “Have you ever enjoyed Tet, Maryam?”\nMaryam: “You mean the Lunar New Year? I once had a chance to be in Vietnam then, __________________ I really liked it.”", options: ["or", "and", "so", "although"], correctIndex: 1, solution: "Bổ sung thông tin → **and**." },
    { id: "e22-8", num: 8, part: "I", qtype: "mcq", prompt: "Bao: “Did you follow SEA GAMES 31, __________________ held in Vietnam from May 12th to 23rd, 2022?”\nMinh: “Of course. Viet Nam won over 200 gold medals.\"", options: ["who is", "which was", "that is", "when was"], correctIndex: 1, solution: "Đại từ quan hệ không xác định cho sự kiện quá khứ → **which was**." },
    { id: "e22-9", num: 9, part: "I", qtype: "mcq", prompt: "Mark: “Viewers from the rural areas can get access to cable television, can’t they?”\nAn: “Yes, there is __________________ local and international programs on different TV channels.”", options: ["lots of", "plenty of", "a variety of", "a number of"], correctIndex: 2, solution: "Có *there is* số ít → **a variety of**." },
    { id: "e22-10", num: 10, part: "I", qtype: "mcq", prompt: "Our teacher suggests __________________ waste paper for the school's recycling scheme.", options: ["collecting", "to collect", "being collected", "to be collecting"], correctIndex: 0, solution: "**suggest + V-ing**." },
    { id: "e22-11", num: 11, part: "I", qtype: "mcq", prompt: "Daisy: \"What is your favorite place to ____________?\"\nLucy: \"Lemongrass Restaurant.\"", options: ["run out", "eat out", "carry out", "fill out"], correctIndex: 1, solution: "**eat out**: đi ăn bên ngoài (nhà hàng)." },
    { id: "e22-12", num: 12, part: "I", qtype: "mcq", prompt: "Farmers use animal dung to __________________ their fields.", options: ["make", "fertilize", "run", "develop"], correctIndex: 1, solution: "**fertilize**: bón phân cho đồng ruộng." },
    { id: "e22-13", num: 13, part: "I", qtype: "mcq", prompt: "Thanh: “Why don’t you reduce the amount of water your family uses?”\nNga: “__________________”", options: ["Nice idea!", "Yes, please.", "No, thanks.", "You’re welcome!"], correctIndex: 0, solution: "Hưởng ứng gợi ý → **Nice idea!**" },
    { id: "e22-14", num: 14, part: "I", qtype: "mcq", prompt: "Chinh: “Congratulations! You scored a superb goal for our team.”\nTung: “__________________”", options: ["Everybody does the same.", "It was the whole team’s effort. Thanks.", "Yes, let’s. The crowd was fantastic.", "Thank you. Everybody can solve this problem."], correctIndex: 1, solution: "Đáp lại lời khen khiêm tốn → **B**." },
    { id: "e22-15", num: 15, part: "II", qtype: "mcq", prompt: "What does the sign tell you to do?", signImage: "/exams/signs/e22-15.png", options: ["Pay attention when being on fire here.", "Extinguish fire inside.", "Don’t play with fire here.", "Exit in the event of a fire."], correctIndex: 3, solution: "Lối thoát hiểm khi có cháy → **D**." },
    { id: "e22-16", num: 16, part: "II", qtype: "mcq", prompt: "What does the sign mean?", signImage: "/exams/signs/e22-16.png", options: ["Bad students will be punished at school.", "Violence is not allowed at school.", "Classmates should not talk too much to each other.", "Younger students mustn’t obey their monitors at school."], correctIndex: 1, solution: "*No bullying* = cấm bạo lực/bắt nạt → **B**." },
    { id: "e22-17", num: 17, part: "III", qtype: "mcq", prompt: "[True / False] The oceans are the largest bodies of water on Earth.", options: ["True", "False"], correctIndex: 0, solution: "**True** — Cuối đoạn 1: *the oceans, the largest bodies of water on Earth*." },
    { id: "e22-18", num: 18, part: "III", qtype: "mcq", prompt: "[True / False] The water cycle is compared to a wheel turning.", options: ["True", "False"], correctIndex: 0, solution: "**True** — *always moving round and round, like a wheel turning*." },
    { id: "e22-19", num: 19, part: "III", qtype: "mcq", prompt: "[True / False] When you look at clouds, you are seeing the beginning part of the water cycle.", options: ["True", "False"], correctIndex: 1, solution: "**False** — *it has no beginning or end*." },
    { id: "e22-20", num: 20, part: "III", qtype: "mcq", prompt: "[True / False] Water is made new every day.", options: ["True", "False"], correctIndex: 1, solution: "**False** — *The water cycle is billions of years old*." },
    { id: "e22-21", num: 21, part: "III", qtype: "mcq", prompt: "Which of the following may be the best title for the reading passage?", options: ["The beginning of the water", "Water on Earth", "The water cycle", "The age of water"], correctIndex: 2, solution: "Toàn bài nói về vòng tuần hoàn nước (**The water cycle**)." },
    { id: "e22-22", num: 22, part: "III", qtype: "mcq", prompt: "In the reading passage, all of the following are mentioned EXCEPT __________________", options: ["The sun makes water hot.", "Water beautifies human life.", "Water is used in the kitchen.", "Clouds and cold air create rain."], correctIndex: 1, solution: "Bài không nhắc đến việc nước làm đẹp cuộc sống con người → **B**." },
    { id: "e22-23", num: 23, part: "IV", qtype: "mcq", prompt: "Blank (23):", options: ["play", "played", "playing", "to be played"], correctIndex: 2, solution: "Cụm quá khứ tiếp diễn *were in the yard **playing***." },
    { id: "e22-24", num: 24, part: "IV", qtype: "mcq", prompt: "Blank (24):", options: ["garage", "basement", "attic", "kitchen"], correctIndex: 1, solution: "Đoạn sau ghi rõ: *made our way up from the **basement***." },
    { id: "e22-25", num: 25, part: "IV", qtype: "mcq", prompt: "Blank (25):", options: ["a sudden", "suddenly", "an immediate", "immediately"], correctIndex: 0, solution: "Thành ngữ **All of a sudden** = đột nhiên." },
    { id: "e22-26", num: 26, part: "IV", qtype: "mcq", prompt: "Blank (26):", options: ["on", "up", "to", "from"], correctIndex: 3, solution: "Mảnh kính **from** (từ) những cửa sổ bị vỡ." },
    { id: "e22-27", num: 27, part: "IV", qtype: "mcq", prompt: "Blank (27):", options: ["tired", "satisfied", "horrible", "worried"], correctIndex: 3, solution: "Không tìm thấy chú chó nên họ rất **worried** (lo lắng)." },
    { id: "e22-28", num: 28, part: "IV", qtype: "mcq", prompt: "Blank (28):", options: ["searched", "phoned", "cried", "watched"], correctIndex: 0, solution: "**searched** everywhere = tìm kiếm khắp nơi." },
    { id: "e22-29", num: 29, part: "V", qtype: "input", baseWord: "ADVERTISE", prompt: "Her father learned that the house was for sale through an ____________________________.", answer: "advertisement", solution: "Sau mạo từ *an* cần danh từ → **advertisement** (mẩu quảng cáo)." },
    { id: "e22-30", num: 30, part: "V", qtype: "input", baseWord: "BENEFIT", prompt: "Physical exercise is _____________________________ to our health.", answer: "beneficial", solution: "**be beneficial to**: có lợi cho." },
    { id: "e22-31", num: 31, part: "V", qtype: "input", baseWord: "ORAL", prompt: "In the speaking examination, answers are presented _________________________ on tape.", answer: "orally", solution: "Bổ nghĩa động từ *presented* → trạng từ **orally** (bằng lời nói)." },
    { id: "e22-32", num: 32, part: "V", qtype: "input", baseWord: "PUBLISH", prompt: "She’s just had an article _________________________ in the Tuoi Tre.", answer: "published", solution: "Thể bị động *have sth + V3* → **published**." },
    { id: "e22-33", num: 33, part: "V", qtype: "input", baseWord: "DISASTROUS", prompt: "Tsunami is a natural _________________________ that can cause great damage.", answer: "disaster", solution: "**natural disaster** = thảm họa thiên nhiên." },
    { id: "e22-34", num: 34, part: "V", qtype: "input", baseWord: "INFORM", prompt: "I like watching the news on TV every day because it’s very _________________________.", answer: "informative", solution: "Tính từ **informative** (nhiều thông tin hữu ích)." },
    { id: "e22-35", num: 35, part: "VI", qtype: "input", rewritePrefix: "Most students tried", prompt: "Rearrange: Most students tried / Entrance exam / to concentrate / for the coming / on studying /.", answer: "to concentrate on studying for the coming Entrance exam", solution: "**Most students tried to concentrate on studying for the coming Entrance exam.**" },
    { id: "e22-36", num: 36, part: "VI", qtype: "input", rewritePrefix: "Global warming", prompt: "Rearrange: Global warming / that happens / over many, many years / is a slow change /.", answer: "is a slow change that happens over many, many years", solution: "**Global warming is a slow change that happens over many, many years.**" },
    { id: "e22-37", num: 37, part: "VII", qtype: "input", rewritePrefix: "When did", prompt: "How long have you been learning English?", answer: "you start learning English?", acceptedAnswers: ["you begin learning english?", "you start to learn english?", "you begin to learn english?"], solution: "*How long have you + V-ing* → **When did you start learning English?**" },
    { id: "e22-38", num: 38, part: "VII", qtype: "input", rewritePrefix: "It took", prompt: "The students spent ten minutes waiting for their bus.", answer: "the students ten minutes to wait for their bus", solution: "*spend + time + V-ing* → **It took + O + time + to V**." },
    { id: "e22-39", num: 39, part: "VII", qtype: "input", rewritePrefix: "My uncle will have his", prompt: "My uncle will send for a mechanic to fix his car tomorrow.", answer: "car fixed by a mechanic tomorrow", acceptedAnswers: ["car fixed tomorrow"], solution: "Thể bị động sai khiến: **have sth + V3 (+ by sb)**." },
    { id: "e22-40", num: 40, part: "VII", qtype: "input", rewritePrefix: "Mrs Thu suggested that the children", prompt: "“What about teaching the children how to cope with an emergency?” said Mrs Thu.", answer: "should be taught how to cope with an emergency", acceptedAnswers: ["be taught how to cope with an emergency"], solution: "Bị động sau *suggest that*: **(should) be taught how to cope with an emergency**." },
  ],
};

function createSeededRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffles questions across the 10 practice exams while strictly preserving:
 * - Each Part only swaps within the same Part (Part I sub-slots: 1-2 pron, 3-4 stress, 5-14 grammar/vocab).
 * - Part III (Cloze) and Part IV (Reading) NEVER reorder questions within a passage;
 *   each passage + its ordered questions move together as an indivisible block.
 * - Part VI (Dictionary Entry) keeps each dictEntry paired with its 2 questions.
 */
function shufflePracticeExams(exams: RealEnglishExam[]): RealEnglishExam[] {
  if (exams.length < 2) return exams;
  const rng = createSeededRng(20261230);

  const part1PronPool = shuffleWithRng(
    exams.flatMap((e) => e.questions.filter((q) => q.part === "I").slice(0, 2)),
    rng
  );
  const part1StressPool = shuffleWithRng(
    exams.flatMap((e) => e.questions.filter((q) => q.part === "I").slice(2, 4)),
    rng
  );
  const part1RestPool = shuffleWithRng(
    exams.flatMap((e) => e.questions.filter((q) => q.part === "I").slice(4)),
    rng
  );
  const part2Pool = shuffleWithRng(
    exams.flatMap((e) => e.questions.filter((q) => q.part === "II")),
    rng
  );
  const part3Blocks = shuffleWithRng(
    exams.map((e) => ({
      section: e.sections.find((s) => s.part === "III")!,
      questions: e.questions.filter((q) => q.part === "III"),
    })),
    rng
  );
  const part4Blocks = shuffleWithRng(
    exams.map((e) => ({
      section: e.sections.find((s) => s.part === "IV")!,
      questions: e.questions.filter((q) => q.part === "IV"),
    })),
    rng
  );
  const part5Pool = shuffleWithRng(
    exams.flatMap((e) => e.questions.filter((q) => q.part === "V")),
    rng
  );
  const part6Blocks = shuffleWithRng(
    exams.map((e) => ({
      section: e.sections.find((s) => s.part === "VI")!,
      questions: e.questions.filter((q) => q.part === "VI"),
    })),
    rng
  );
  const part7Pool = shuffleWithRng(
    exams.flatMap((e) => e.questions.filter((q) => q.part === "VII")),
    rng
  );

  return exams.map((exam, idx) => {
    const p1 = [
      ...part1PronPool.slice(idx * 2, idx * 2 + 2),
      ...part1StressPool.slice(idx * 2, idx * 2 + 2),
      ...part1RestPool.slice(idx * 10, idx * 10 + 10),
    ];
    const p2 = part2Pool.slice(idx * 2, idx * 2 + 2);
    const p3 = part3Blocks[idx];
    const p4 = part4Blocks[idx];
    const p5 = part5Pool.slice(idx * 6, idx * 6 + 6);
    const p6 = part6Blocks[idx];
    const p7 = part7Pool.slice(idx * 4, idx * 4 + 4);

    const sections = exam.sections.map((sec) => {
      if (sec.part === "III") return p3.section;
      if (sec.part === "IV") return p4.section;
      if (sec.part === "VI") return p6.section;
      return sec;
    });

    const combined = [
      ...p1,
      ...p2,
      ...p3.questions,
      ...p4.questions,
      ...p5,
      ...p6.questions,
      ...p7,
    ].map((q, qIdx) => ({
      ...q,
      num: qIdx + 1,
    }));

    return {
      ...exam,
      sections,
      questions: combined,
    };
  });
}

export const PRACTICE_ENGLISH_EXAMS: RealEnglishExam[] = shufflePracticeExams([
  ...VE_DICH_1_TO_5,
  ...VE_DICH_6_TO_10,
]);

export const REAL_ENGLISH_EXAMS: RealEnglishExam[] = [
  EXAM_2026,
  EXAM_2025,
  EXAM_2024,
  EXAM_2023,
  EXAM_2022,
  ...PRACTICE_ENGLISH_EXAMS,
];
