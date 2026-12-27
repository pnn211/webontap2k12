import type { QuestionItem } from "@/types";
import type { SkillTestSet } from "./engPronunciation";
import { shuffleSkillTestSets } from "@/lib/shuffleSkillSets";

const mk = (
  n: number,
  prompt: string,
  rewritePrefix: string,
  answer: string,
  solution: string,
  acceptedAnswers?: string[]
): QuestionItem => ({
  id: `rw-${n}`,
  subject: "anh",
  category: "rewrite",
  difficulty: n <= 40 ? "easy" : n <= 80 ? "medium" : "hard",
  qtype: "input",
  prompt,
  rewritePrefix,
  answer,
  acceptedAnswers,
  solution,
  sourceLabel: `Bứt phá viết câu · Câu ${n}`,
});

const ALL_REWRITE_QUESTIONS: QuestionItem[] = [
  // ========== ĐỀ 1 (Câu 1–25) ==========
  mk(
    1,
    '“I think you should replant this tree in a pot tomorrow”, Nam said to me.',
    "Nam suggested",
    "replanting that tree in a pot the next day",
    "Cấu trúc **suggest + V-ing** (hoặc *suggest that S + (should) + V*); lùi *this → that*, *tomorrow → the next day / the following day*.",
    [
      "replanting that tree in a pot the following day",
      "that I should replant that tree in a pot the next day",
      "that I replant that tree in a pot the next day",
      "I should replant that tree in a pot the next day",
      "I replant that tree in a pot the next day",
      "that I should replant that tree in a pot the following day",
      "that I replant that tree in a pot the following day",
    ]
  ),
  mk(
    2,
    "Being a volunteer means you have to participate in various social projects and charities.",
    "Being a volunteer means you have to take",
    "part in various social projects and charities",
    "**participate in** = **take part in** (tham gia vào)."
  ),
  mk(
    3,
    "Although they worked very hard, they earned little money.",
    "Despite",
    "working very hard, they earned little money",
    "**Although + mệnh đề** → **Despite + V-ing / N-phrase** (hai mệnh đề cùng chủ ngữ *they*).",
    ["their hard work, they earned little money", "the fact that they worked very hard, they earned little money"]
  ),
  mk(
    4,
    "Let’s review the grammar one more time before the test.",
    "Let’s go",
    "over the grammar one more time before the test",
    "**review** = **go over** (ôn lại, xem lại)."
  ),
  mk(
    5,
    "They have built this pagoda for nearly two months.",
    "This pagoda started",
    "to be built nearly two months ago",
    "Chuyển từ hiện tại hoàn thành sang quá khứ đơn bị động với **started to be V3/ed / started being V3/ed ... ago**.",
    ["being built nearly two months ago"]
  ),
  mk(
    6,
    "He has more cars than me.",
    "I",
    "don't have as many cars as him",
    "So sánh hơn **more + N (đếm được)** → phủ định **don't have as many + N + as**.",
    [
      "do not have as many cars as him",
      "don't have as many cars as he does",
      "do not have as many cars as he does",
      "have fewer cars than him",
      "have fewer cars than he does",
    ]
  ),
  mk(
    7,
    "No one in the presentation team is as young as Mai.",
    "Mai",
    "is the youngest person in the presentation team",
    "Không ai trẻ bằng Mai → **Mai is the youngest (person/one/member) in the presentation team**.",
    [
      "is the youngest in the presentation team",
      "is the youngest member in the presentation team",
      "is the youngest one in the presentation team",
    ]
  ),
  mk(
    8,
    "Climate change is mostly caused by human activities such as deforestation and burning fossil fuels.",
    "Climate change mostly results",
    "from human activities such as deforestation and burning fossil fuels",
    "**be caused by** = **result from** (là do nguyên nhân từ)."
  ),
  mk(
    9,
    "I hide the truth from them because they are not reliable.",
    "If they",
    "were reliable, I wouldn't hide the truth from them",
    "Câu điều kiện loại 2 trái với thực tế hiện tại: **If + S + were/V2, S + would(n't) + V**.",
    [
      "were reliable, I would not hide the truth from them",
      "were reliable, I wouldn't keep the truth from them",
    ]
  ),
  mk(
    10,
    "We wear our jackets and went for a walk though it was raining.",
    "We put",
    "on our jackets and went for a walk though it was raining",
    "**wear** (hành động mặc vào) = **put on**."
  ),
  mk(
    11,
    "It was heartwarming for him to see his children take the first steps in their life.",
    "Seeing his children",
    "take the first steps in their life was heartwarming for him",
    "Đưa cụm **V-ing** (*Seeing his children...*) lên làm chủ ngữ thay cho cấu trúc **It was adj for sb to V**.",
    ["take the first steps in their life was heartwarming to him"]
  ),
  mk(
    12,
    "Many ancient tools were discovered accidentally by ordinary people.",
    "Many ancient tools were not",
    "discovered intentionally by ordinary people",
    "Trái nghĩa của **accidentally** (tình cờ) là **intentionally / on purpose / by design** (cố ý).",
    [
      "discovered on purpose by ordinary people",
      "discovered deliberately by ordinary people",
      "found intentionally by ordinary people",
      "found on purpose by ordinary people",
    ]
  ),
  mk(
    13,
    '“You had better book the ticket early, Tim”, Mr. Smith said.',
    "Mr. Smith suggested",
    "Tim should book the ticket early",
    "Cấu trúc **suggest (that) S + (should) + V** (hoặc *suggest booking the ticket early*).",
    [
      "that Tim should book the ticket early",
      "that Tim book the ticket early",
      "Tim book the ticket early",
      "Tim booking the ticket early",
      "booking the ticket early to Tim",
    ]
  ),
  mk(
    14,
    "My parents will go on a vacation this Sunday, so I will have to take care of my younger brother.",
    "I will have to look",
    "after my younger brother because my parents will go on a vacation this Sunday",
    "**take care of** = **look after** (chăm sóc).",
    [
      "after my younger brother since my parents will go on a vacation this Sunday",
      "after my younger brother as my parents will go on a vacation this Sunday",
      "after my younger brother because my parents are going on a vacation this Sunday",
    ]
  ),
  mk(
    15,
    "I got a technician to fix my computer. He used to study in the same class as my father.",
    "I had my",
    "computer fixed by a technician who used to study in the same class as my father",
    "Thể truyền khiến bị động **have sth V3/ed by sb** kết hợp mệnh đề quan hệ **who**."
  ),
  mk(
    16,
    "If you don’t know a word’s meaning, you can find it in the dictionary.",
    "You can look",
    "up a word's meaning in the dictionary if you don't know it",
    "**find (a word) in the dictionary** = **look up** (tra cứu từ điển).",
    [
      "up the meaning of a word in the dictionary if you don't know it",
      "a word's meaning up in the dictionary if you don't know it",
      "it up in the dictionary if you don't know a word's meaning",
    ]
  ),
  mk(
    17,
    'I have never participated in a meaningful campaign like “Kun Milk For Kids” before.',
    "This is the",
    'first time I have ever participated in a meaningful campaign like "Kun Milk For Kids"',
    "**I have never + V3/ed ... before** = **This is the first time I have (ever) + V3/ed ...**.",
    [
      'first time I have participated in a meaningful campaign like "Kun Milk For Kids"',
      "first time I have participated in a meaningful campaign like Kun Milk For Kids",
      "first time I have ever participated in a meaningful campaign like Kun Milk For Kids",
    ]
  ),
  mk(
    18,
    "They began the journey with excitement after preparing a delicious spread of fruits and snacks.",
    "They set",
    "off on the journey with excitement after preparing a delicious spread of fruits and snacks",
    "**begin the journey** = **set off / set out (on the journey)** (khởi hành).",
    [
      "out on the journey with excitement after preparing a delicious spread of fruits and snacks",
      "off for the journey with excitement after preparing a delicious spread of fruits and snacks",
    ]
  ),
  mk(
    19,
    "Our school is opening an English Club. Students can review important knowledge through this club.",
    "Our school is",
    "opening an English Club through which students can review important knowledge",
    "Gộp câu bằng đại từ quan hệ kèm giới từ: **through which** (thay cho *through this club*).",
    ["opening an English Club which students can review important knowledge through"]
  ),
  mk(
    20,
    "My father is a reliable person, so I admire him very much.",
    "I look",
    "up to my father very much because he is a reliable person",
    "**admire** = **look up to** (ngưỡng mộ, kính trọng).",
    [
      "up to my father because he is a reliable person",
      "up to my father very much since he is a reliable person",
      "up to my father very much as he is a reliable person",
    ]
  ),
  mk(
    21,
    "This year’s test is not as difficult as last year’s one.",
    "Last year, the test was",
    "more difficult than this year's one",
    "Không khó bằng năm ngoái → **năm ngoái khó hơn năm nay** (*more difficult than*).",
    [
      "more difficult than this year's",
      "more difficult than this year's test",
      "harder than this year's one",
      "harder than this year's",
    ]
  ),
  mk(
    22,
    "This is the first time we have seen an alien in real life.",
    "We have",
    "never seen an alien in real life before",
    "**This is the first time S + have + V3/ed** = **S + have never + V3/ed ... before**."
  ),
  mk(
    23,
    "I suggest educating the kids to behave politely with the elderly.",
    "It’s necessary for the",
    "kids to be educated to behave politely with the elderly",
    "**It's necessary for sb to be V3/ed** (cần thiết cho lũ trẻ được giáo dục...)."
  ),
  mk(
    24,
    "She is a faster cyclist than me.",
    "I do",
    "not cycle as fast as her",
    "Đổi tính từ (*faster cyclist*) sang động từ + trạng từ (*cycle as fast as*).",
    [
      "not cycle as fast as she does",
      "not cycle so fast as her",
      "not cycle so fast as she does",
    ]
  ),
  mk(
    25,
    "The event was postponed because the weather was terrible for traveling.",
    "Because of",
    "the terrible weather for traveling, the event was postponed",
    "**Because + mệnh đề** → **Because of + cụm danh từ** (*the terrible weather for traveling*).",
    [
      "the terrible weather, the event was postponed",
      "the fact that the weather was terrible for traveling, the event was postponed",
    ]
  ),

  // ========== ĐỀ 2 (Câu 26–50) ==========
  mk(
    26,
    "This book is too complicated for anyone without advanced knowledge to understand.",
    "This book is so",
    "complicated that no one without advanced knowledge can understand it",
    "Cấu trúc **too + adj + for sb + to V** → **so + adj + that + S + can't/no one can + V + O**.",
    [
      "complicated that anyone without advanced knowledge can't understand it",
      "complicated that anyone without advanced knowledge cannot understand it",
    ]
  ),
  mk(
    27,
    "I have played badminton with my friends for two months.",
    "It has",
    "been two months since I last played badminton with my friends",
    "Cấu trúc **It has been + khoảng thời gian + since + S + (last) + V2/ed**.",
    [
      "been two months since I started playing badminton with my friends",
      "been two months since I began playing badminton with my friends",
    ]
  ),
  mk(
    28,
    "I can’t wait to go to Da Lat with my class tomorrow.",
    "I’m looking",
    "forward to going to Da Lat with my class tomorrow",
    "**can't wait to V** = **look forward to + V-ing** (háo hức mong đợi)."
  ),
  mk(
    29,
    "His explanation was more detailed than mine, which covered every aspect of the topic.",
    "My",
    "explanation was not as detailed as his, which covered every aspect of the topic",
    "Chuyển so sánh hơn → phủ định **not as + adj + as**.",
    [
      "explanation wasn't as detailed as his, which covered every aspect of the topic",
      "explanation was less detailed than his, which covered every aspect of the topic",
    ]
  ),
  mk(
    30,
    "After a long discussion, they decided to abandon the idea of starting a new project.",
    "They decided to call",
    "off the idea of starting a new project after a long discussion",
    "**abandon / cancel** = **call off** (hủy bỏ, từ bỏ).",
    ["off the new project after a long discussion"]
  ),
  mk(
    31,
    "The company was successful in launching the new product.",
    "The company managed",
    "to launch the new product",
    "**be successful in + V-ing** = **manage to + V** (thành công làm gì).",
    ["to launch the new product successfully"]
  ),
  mk(
    32,
    '"Don\'t forget to complete the project proposal before the meeting," he said to her.',
    "He suggested",
    "that she should complete the project proposal before the meeting",
    "Cấu trúc **suggest (that) + S + (should) + V** hoặc **suggest + V-ing**.",
    [
      "she should complete the project proposal before the meeting",
      "she complete the project proposal before the meeting",
      "that she complete the project proposal before the meeting",
      "completing the project proposal before the meeting",
    ]
  ),
  mk(
    33,
    "I have to finish the report, or I will miss the deadline.",
    "Unless",
    "I finish the report, I will miss the deadline",
    "**Mệnh đề 1, or mệnh đề 2** = **Unless + mệnh đề khẳng định, mệnh đề 2**."
  ),
  mk(
    34,
    "Playing games is more interesting to me than listening to music.",
    "I prefer",
    "playing games to listening to music",
    "Cấu trúc **prefer + V-ing + to + V-ing** (thích làm gì hơn làm gì)."
  ),
  mk(
    35,
    '“Why don’t you inform me about the meeting?" her boss asked her.',
    "Her boss asked",
    "her why she didn't inform him about the meeting",
    "Câu tường thuật câu hỏi Wh-: lùi thì *don't inform → didn't inform*, đổi đại từ *you → she*, *me → him/her*.",
    [
      "her why she did not inform him about the meeting",
      "her why she didn't inform her about the meeting",
      "why she didn't inform him about the meeting",
    ]
  ),
  mk(
    36,
    "Jack likes watching horror movies better than watching romantic ones.",
    "Jack would prefer",
    "to watch horror movies rather than watch romantic ones",
    "Cấu trúc **would prefer to V rather than (to) V**.",
    [
      "to watch horror movies rather than romantic ones",
      "to watch horror movies rather than watching romantic ones",
    ]
  ),
  mk(
    37,
    "Due to the severe storm, the scheduled flight was unexpectedly canceled.",
    "Because",
    "the storm was severe, the scheduled flight was unexpectedly canceled",
    "**Due to + cụm danh từ** → **Because + mệnh đề** (*the storm was severe*).",
    [
      "of the severe storm, the scheduled flight was unexpectedly canceled",
      "there was a severe storm, the scheduled flight was unexpectedly canceled",
    ]
  ),
  mk(
    38,
    "Mary successfully overcame her deep sadness and regained her happiness over time.",
    "Mary successfully got",
    "over her deep sadness and regained her happiness over time",
    "**overcome** = **get over** (vượt qua nỗi buồn/khó khăn)."
  ),
  mk(
    39,
    "Students have to take notice of the difficult questions.",
    "Students have to pay",
    "attention to the difficult questions",
    "**take notice of** = **pay attention to** (chú ý đến)."
  ),
  mk(
    40,
    "The students admire their teacher for her deep passion and wide knowledge.",
    "The students look",
    "up to their teacher for her deep passion and wide knowledge",
    "**admire** = **look up to** (ngưỡng mộ)."
  ),
  mk(
    41,
    "Her performance in the competition was better than everyone else’s.",
    "Her performance was",
    "the best in the competition",
    "Tốt hơn tất cả mọi người khác → so sánh nhất **the best (performance) in the competition**.",
    ["the best performance in the competition"]
  ),
  mk(
    42,
    "My father has been finding his old box of pictures for two hours.",
    "My father began",
    "finding his old box of pictures two hours ago",
    "**have/has been V-ing + for + thời gian** = **began + V-ing/to V + thời gian + ago**.",
    ["to find his old box of pictures two hours ago"]
  ),
  mk(
    43,
    "She doesn’t play the piano now, but she played it when she was younger.",
    "She used",
    "to play the piano when she was younger",
    "**used to + V**: thói quen trong quá khứ nhưng nay không còn nữa."
  ),
  mk(
    44,
    "They didn't arrive on time because of the traffic.",
    "The traffic prevented",
    "them from arriving on time",
    "Cấu trúc **prevent sb from + V-ing** (ngăn cản ai làm gì)."
  ),
  mk(
    45,
    "The garden was filled with a variety of colorful flowers, which made it a beautiful sight.",
    "A variety of colorful flowers",
    "filled the garden, which made it a beautiful sight",
    "Chuyển từ bị động (**be filled with**) sang câu chủ động (*filled the garden*).",
    ["filled the garden, making it a beautiful sight"]
  ),
  mk(
    46,
    "This movie seems uninteresting to me.",
    "I am not",
    "interested in this movie",
    "**uninteresting to me** = **not interested in** (tính từ đuôi *-ed* chỉ cảm xúc người)."
  ),
  mk(
    47,
    "She is used to waking up early every morning to go for a jog before work, which helps her start the day with energy.",
    "She is accustomed",
    "to waking up early every morning to go for a jog before work, which helps her start the day with energy",
    "**be used to + V-ing** = **be accustomed to + V-ing** (quen với việc gì)."
  ),
  mk(
    48,
    "How long have you learnt English at this language center?",
    "When did",
    "you start learning English at this language center?",
    "**How long have you V3/ed?** = **When did you start/begin + V-ing/to V?**",
    [
      "you begin learning English at this language center?",
      "you start to learn English at this language center?",
      "you begin to learn English at this language center?",
      "you start learning English at this language center",
    ]
  ),
  mk(
    49,
    "My mother suddenly appeared when I was doing my homework.",
    "My mother suddenly turned",
    "up when I was doing my homework",
    "**appear** = **turn up / show up** (xuất hiện)."
  ),
  mk(
    50,
    "Nhan doesn’t know why Kim refused his proposal.",
    "Nhan doesn’t know why Kim turned",
    "down his proposal",
    "**refuse** = **turn down** (từ chối).",
    ["his proposal down"]
  ),

  // ========== ĐỀ 3 (Câu 51–75) ==========
  mk(
    51,
    "Do your homework or the teacher will not allow you to get into the classroom.",
    "If",
    "you don't do your homework, the teacher will not allow you to get into the classroom",
    "Chuyển câu mệnh lệnh với **or** sang câu điều kiện loại 1 phủ định **If you don't + V, ...**.",
    [
      "you do not do your homework, the teacher will not allow you to get into the classroom",
      "you don't do your homework, the teacher won't allow you to get into the classroom",
    ]
  ),
  mk(
    52,
    "They usually gather at the café to relax together.",
    "They hang",
    "out at the café to relax together",
    "**gather to relax** = **hang out** (tụ tập đi chơi, thư giãn).",
    ["out at the café together to relax"]
  ),
  mk(
    53,
    "He received such a lot of support from his friends during difficult times.",
    "He received so",
    "much support from his friends during difficult times",
    "**such a lot of + N (không đếm được)** = **so much + N**."
  ),
  mk(
    54,
    "I never intended to disappoint you, but unfortunately, I couldn’t complete the project on time.",
    "I never intended to let",
    "you down, but unfortunately, I couldn't complete the project on time",
    "**disappoint sb** = **let sb down** (làm ai thất vọng)."
  ),
  mk(
    55,
    "I cannot join your birthday party because I do not have enough money to buy a present for you.",
    "If",
    "I had enough money to buy a present for you, I could join your birthday party",
    "Câu điều kiện loại 2 trái với hiện tại: **If + S + had, S + could/would + V**.",
    [
      "I had enough money to buy a present for you, I would join your birthday party",
      "I had enough money, I could join your birthday party",
    ]
  ),
  mk(
    56,
    "After years of struggling in the industry, Tom decided to quit his career and start a new life.",
    "Tom decided to give",
    "up his career and start a new life after years of struggling in the industry",
    "**quit** = **give up** (từ bỏ)."
  ),
  mk(
    57,
    "My younger sister was reading in the living room when our grandparents unexpectedly arrived for a surprise visit.",
    "While",
    "my younger sister was reading in the living room, our grandparents unexpectedly arrived for a surprise visit",
    "**While + QK tiếp diễn, QK đơn** (một hành động đang diễn ra thì hành động khác xen vào)."
  ),
  mk(
    58,
    "Sarah finally decided to become friends again with her best friend by apologizing and inviting her out for coffee.",
    "Sarah finally decided to make",
    "up with her best friend by apologizing and inviting her out for coffee",
    "**become friends again with** = **make up with** (làm hòa với)."
  ),
  mk(
    59,
    "We had a crucial meeting. Important issues were discussed in that meeting.",
    "We had",
    "a crucial meeting in which important issues were discussed",
    "Gộp câu bằng mệnh đề quan hệ với giới từ: **in which** (= *where*).",
    [
      "a crucial meeting where important issues were discussed",
      "a crucial meeting which important issues were discussed in",
    ]
  ),
  mk(
    60,
    "Though I worked very hard these days, I got an unexpectable score.",
    "In spite",
    "of working very hard these days, I got an unexpectable score",
    "**Though + mệnh đề** → **In spite of + V-ing / N-phrase**.",
    [
      "of my hard work these days, I got an unexpectable score",
      "of the fact that I worked very hard these days, I got an unexpectable score",
    ]
  ),
  mk(
    61,
    "I began researching on Mexico City three months ago.",
    "I have",
    "researched on Mexico City for three months",
    "**began V-ing ... ago** = **have V3/ed / have been V-ing ... for ...**.",
    ["been researching on Mexico City for three months", "researched Mexico City for three months"]
  ),
  mk(
    62,
    "They transformed a unique skatepark from an empty church.",
    "They turned",
    "an empty church into a unique skatepark",
    "**transform A from B** = **turn B into A** (biến B thành A)."
  ),
  mk(
    63,
    "This house doesn’t have enough room for all of us.",
    "We wish there",
    "were enough room in this house for all of us",
    "Câu ước ở hiện tại với **there**: **wish there were + N**.",
    ["was enough room in this house for all of us", "were enough room for all of us in this house"]
  ),
  mk(
    64,
    "Vanga was a famous seer. She predicted a lot about the Earth.",
    "Vanga, who made",
    "a lot of predictions about the Earth, was a famous seer",
    "Dùng mệnh đề quan hệ không xác định kết hợp cụm danh từ **make a lot of predictions**.",
    ["many predictions about the Earth, was a famous seer"]
  ),
  mk(
    65,
    "My uncle last wrote to me when he was in Amsterdam.",
    "My uncle hasn’t",
    "written to me since he was in Amsterdam",
    "**last + V2/ed + when ...** = **hasn't + V3/ed + since ...**."
  ),
  mk(
    66,
    "I tried my best to do my final exam so that I could get a good result.",
    "I tried my best to do my final exam so as",
    "to get a good result",
    "**so that + S + could + V** = **so as to + V** (để làm gì)."
  ),
  mk(
    67,
    "Linda has worn glasses for 10 years, so she doesn’t mind wearing them.",
    "Linda gets",
    "used to wearing glasses",
    "**get used to + V-ing**: quen dần với việc gì.",
    ["used to wearing them", "used to wearing glasses because she has worn them for 10 years"]
  ),
  mk(
    68,
    "The government is going to build new schools at the city center next year.",
    "New schools",
    "are going to be built at the city center next year",
    "Câu bị động tương lai gần: **S + am/is/are + going to be + V3/ed**.",
    ["are going to be built at the city center by the government next year"]
  ),
  mk(
    69,
    "That experience was the most unforgettable in my entire journey, which left a lasting impact on me.",
    "No other",
    "experience in my entire journey was as unforgettable as that one, which left a lasting impact on me",
    "So sánh nhất → **No other + N + was + as/so + adj + as + ...**.",
    ["experience in my entire journey was as unforgettable as that experience"]
  ),
  mk(
    70,
    "Can you kindly lend me a hand with this project since I’m struggling to complete it on time by myself?",
    "Can you kindly do",
    "me a favor with this project since I'm struggling to complete it on time by myself?",
    "**lend sb a hand** = **do sb a favor** (giúp đỡ ai một tay).",
    ["me a favor and help me with this project since I'm struggling to complete it on time by myself?"]
  ),
  mk(
    71,
    "There are many beautiful historical landmarks in Paris that attract millions of tourists every year.",
    "Paris has",
    "many beautiful historical landmarks that attract millions of tourists every year",
    "**There are X in Y** = **Y has X**."
  ),
  mk(
    72,
    "Linda played the piano every evening in the past, but now she hardly has time for it.",
    "Linda used",
    "to play the piano every evening, but now she hardly has time for it",
    "**used to + V**: diễn tả thói quen trong quá khứ.",
    ["to play the piano every evening"]
  ),
  mk(
    73,
    '“What about watching Tho Oi at the movie theater this Sunday?” He said to me.',
    "He suggested Tho Oi",
    "be watched at the movie theater this Sunday",
    "Bị động sau **suggest (that) S + (should) be + V3/ed** (gợi ý xem bộ phim đó).",
    ["should be watched at the movie theater this Sunday", "be watched at the movie theater that Sunday"]
  ),
  mk(
    74,
    "If we do not act immediately, the environment will be polluted badly.",
    "If we do not take",
    "action immediately, the environment will be polluted badly",
    "**act** = **take action** (hành động).",
    ["immediate action, the environment will be polluted badly"]
  ),
  mk(
    75,
    "The picture was too small for us to see at that distance.",
    "It was such",
    "a small picture that we couldn't see it at that distance",
    "**too + adj + for sb + to V** = **It was such a/an + adj + N + that + S + couldn't + V + O**.",
    ["a small picture that we could not see it at that distance"]
  ),

  // ========== ĐỀ 4 (Câu 76–100) ==========
  mk(
    76,
    "I consider Hoa the most intelligent girl in class. She can solve all the questions in the exam.",
    "Hoa,",
    "whom I consider the most intelligent girl in class, can solve all the questions in the exam",
    "Gộp câu bằng mệnh đề quan hệ không xác định với **whom/who**.",
    [
      "who I consider the most intelligent girl in class, can solve all the questions in the exam",
      "who can solve all the questions in the exam, is considered the most intelligent girl in class",
    ]
  ),
  mk(
    77,
    "I last saw Liam over three years ago.",
    "The last",
    "time I saw Liam was over three years ago",
    "**S + last + V2/ed + thời gian** = **The last time + S + V2/ed + was + thời gian**."
  ),
  mk(
    78,
    "It was easy for me to organize all the documents into neat folders.",
    "Organizing",
    "all the documents into neat folders was easy for me",
    "Đưa cụm **V-ing** (*Organizing...*) lên làm chủ ngữ của câu."
  ),
  mk(
    79,
    "The competition was postponed due to the heavy rain.",
    "The competition was put",
    "off due to the heavy rain",
    "**postpone** = **put off** (trì hoãn)."
  ),
  mk(
    80,
    "The question is too difficult for all the students in the class to answer.",
    "It is such",
    "a difficult question that none of the students in the class can answer it",
    "**too + adj + to V** → **such a/an + adj + N + that + ...**.",
    [
      "a difficult question that all the students in the class can't answer it",
      "a difficult question that all the students in the class cannot answer it",
    ]
  ),
  mk(
    81,
    "The weather was hot outside, but he left the air-conditioner inactive.",
    "He didn’t turn",
    "on the air-conditioner even though the weather was hot outside",
    "**left inactive** = **didn't turn on** (không bật máy lạnh).",
    [
      "on the air-conditioner although the weather was hot outside",
      "the air-conditioner on although the weather was hot outside",
      "on the air-conditioner despite the hot weather outside",
    ]
  ),
  mk(
    82,
    "They canceled the meeting due to bad weather.",
    "They called",
    "off the meeting due to bad weather",
    "**cancel** = **call off** (hủy bỏ)."
  ),
  mk(
    83,
    "The song was so impressive that we couldn’t stop replaying it.",
    "It was",
    "such an impressive song that we couldn't stop replaying it",
    "**so + adj + that** → **such a/an + adj + N + that**.",
    ["such an impressive song that we could not stop replaying it"]
  ),
  mk(
    84,
    "Hard work can bring her success.",
    "If",
    "she works hard, she can succeed",
    "Chuyển sang câu điều kiện loại 1: **If she works hard, she can/will be successful (succeed)**.",
    [
      "she works hard, she can be successful",
      "she works hard, she will succeed",
      "she works hard, she will be successful",
      "she works hard, it can bring her success",
    ]
  ),
  mk(
    85,
    "He started learning French when he was 10.",
    "He has",
    "learnt French since he was 10",
    "**started + V-ing + when** = **has + V3/ed (been V-ing) + since**.",
    [
      "learned French since he was 10",
      "been learning French since he was 10",
    ]
  ),
  mk(
    86,
    "I will investigate the issue tomorrow because I’m not enough energy to do it today.",
    "I will look",
    "into the issue tomorrow because I don't have enough energy to do it today",
    "**investigate** = **look into** (điều tra, xem xét kỹ).",
    ["into the issue tomorrow because I'm not energetic enough to do it today"]
  ),
  mk(
    87,
    "There's no other place in the city as vibrant as this one.",
    "This place is",
    "the most vibrant in the city",
    "Không nơi nào sôi động bằng nơi này → so sánh nhất **the most vibrant (place) in the city**.",
    ["the most vibrant place in the city"]
  ),
  mk(
    88,
    "She tolerates his bad habits although he never intends to modify it.",
    "She puts",
    "up with his bad habits although he never intends to modify them",
    "**tolerate** = **put up with** (chịu đựng).",
    ["up with his bad habits although he never intends to modify it"]
  ),
  mk(
    89,
    "Because my friends aren’t able to see me off, I can’t give them farewell presents.",
    "I could",
    "give my friends farewell presents if they were able to see me off",
    "Câu điều kiện loại 2 trái với hiện tại: **I could + V + if + S + were/could...**.",
    ["give them farewell presents if my friends were able to see me off"]
  ),
  mk(
    90,
    "If I were you, I would work harder to gain high scores at school.",
    "I suggest",
    "that you should work harder to gain high scores at school",
    "Cấu trúc **suggest (that) you (should) + V** hoặc **suggest + V-ing**.",
    [
      "you should work harder to gain high scores at school",
      "you work harder to gain high scores at school",
      "working harder to gain high scores at school",
    ]
  ),
  mk(
    91,
    "She is sorry she is not able to give her friend a lift to school.",
    "She wishes",
    "she were able to give her friend a lift to school",
    "Câu ước trái với hiện tại: **wish + S + could / were able to + V**.",
    [
      "she could give her friend a lift to school",
      "she was able to give her friend a lift to school",
    ]
  ),
  mk(
    92,
    "He regrets not studying hard for the exam.",
    "He wishes",
    "he had studied hard for the exam",
    "Câu ước trái với quá khứ (*regret not V-ing*) → **wish + S + had + V3/ed**."
  ),
  mk(
    93,
    "It’s her responsibility to pick up groceries for the family each week.",
    "She is",
    "responsible for picking up groceries for the family each week",
    "**It's sb's responsibility to V** = **S + be responsible for + V-ing**."
  ),
  mk(
    94,
    "Mateo couldn’t eat the pancake because it was very bad.",
    "Because of",
    "the very bad pancake, Mateo couldn't eat it",
    "**Because + mệnh đề** → **Because of + cụm danh từ** (*the very bad pancake / its bad taste*).",
    [
      "the bad pancake, Mateo couldn't eat it",
      "how bad the pancake was, Mateo couldn't eat it",
    ]
  ),
  mk(
    95,
    "The volunteers discussed what to do for the upcoming bake sale.",
    "The volunteers had",
    "a discussion about what to do for the upcoming bake sale",
    "**discuss** = **have a discussion about/on**.",
    ["a discussion on what to do for the upcoming bake sale"]
  ),
  mk(
    96,
    "Our car stopped working on the way to the airport.",
    "Our car broke",
    "down on the way to the airport",
    "**stop working** (xe/máy móc hỏng) = **break down**."
  ),
  mk(
    97,
    "I don’t have enough time to take up a new language.",
    "I wish",
    "I had enough time to take up a new language",
    "Câu ước ở hiện tại: **I wish + S + V2/ed** (*had*)."
  ),
  mk(
    98,
    "They stopped smoking two months ago because it is not good for their health.",
    "They gave",
    "up smoking two months ago because it is not good for their health",
    "**stop (a habit)** = **give up** (từ bỏ)."
  ),
  mk(
    99,
    "Anna sings so beautifully that everyone gets emotional.",
    "Anna is such",
    "a beautiful singer that everyone gets emotional",
    "Đổi trạng từ (*sings so beautifully*) → cụm danh từ (**such a beautiful singer that**)."
  ),
  mk(
    100,
    "“Did you see me when I was going on a date yesterday morning?” – Jack said to his mother.",
    "Jack",
    "asked his mother if she had seen him when he was going on a date the previous morning",
    "Câu tường thuật câu hỏi Yes/No ở quá khứ đơn: lùi về **had seen**, đổi *yesterday morning → the previous morning / the morning before*.",
    [
      "asked his mother whether she had seen him when he was going on a date the previous morning",
      "asked his mother if she had seen him when he was going on a date the morning before",
      "asked his mother whether she had seen him when he was going on a date the morning before",
    ]
  ),

  // ========== ĐỀ 5 (Câu 101–120) ==========
  mk(
    101,
    "The museum was so crowded that we couldn’t see all the exhibits.",
    "It was",
    "such a crowded museum that we couldn't see all the exhibits",
    "**so + adj + that** → **It was such a/an + adj + N + that**.",
    ["such a crowded museum that we could not see all the exhibits"]
  ),
  mk(
    102,
    "She started learning how to code in May.",
    "She has",
    "learnt how to code since May",
    "**started + V-ing + in [tháng]** = **has + V3/ed (been V-ing) + since [tháng]**.",
    ["learned how to code since May", "been learning how to code since May"]
  ),
  mk(
    103,
    "They postponed the concert because of the heavy rain.",
    "The heavy rain caused",
    "them to postpone the concert",
    "Cấu trúc **cause sb to V** hoặc **cause + N**.",
    ["the postponement of the concert", "the concert to be postponed"]
  ),
  mk(
    104,
    "Nam's parents raised him in a small village in the countryside.",
    "Nam was brought",
    "up by his parents in a small village in the countryside",
    "**raise** = **bring up** (nuôi nấng); chuyển sang bị động *was brought up*.",
    ["up in a small village in the countryside by his parents"]
  ),
  mk(
    105,
    "When did you start saving money for our trip?",
    "How long have",
    "you been saving money for our trip?",
    "**When did you start + V-ing?** = **How long have you been V-ing / V3/ed?**",
    ["you saved money for our trip?"]
  ),
  mk(
    106,
    "The fund-raising concert for the remote areas lasted for two hours.",
    "The concert",
    "went on for two hours",
    "**last** (kéo dài) = **go on** (tiếp diễn/kéo dài) — giữ nguyên ý.",
    [
      "for the remote areas went on for two hours",
      "was a two-hour fund-raising event for the remote areas",
    ]
  ),
  mk(
    107,
    "Before failing the final test, his brother used to play video games.",
    "After failing the final test, his brother no",
    "longer played video games",
    "**used to + V** → phủ định **no longer + V2/ed** (không còn làm nữa)."
  ),
  mk(
    108,
    "My father, fortunately, reached the informed destination just in time.",
    "My father, fortunately, arrived",
    "at the informed destination just in time",
    "**reach + địa điểm** = **arrive at/in + địa điểm**.",
    ["in the informed destination just in time"]
  ),
  mk(
    109,
    "Because she overcame her illness quickly, she did not have to do the test alone.",
    "Because of getting",
    "over her illness quickly, she did not have to do the test alone",
    "**overcome** = **get over**; sau **Because of** dùng **V-ing**."
  ),
  mk(
    110,
    "Although he doesn’t have money, he still donates a bit to charity.",
    "In",
    "spite of having no money, he still donates a bit to charity",
    "**Although + mệnh đề** → **In spite of + V-ing / N-phrase**.",
    [
      "spite of not having money, he still donates a bit to charity",
      "spite of not having any money, he still donates a bit to charity",
      "spite of his lack of money, he still donates a bit to charity",
    ]
  ),
  mk(
    111,
    "Did you know that girl? The girl was standing at the corner when you were talking to me yesterday.",
    "Did you know",
    "the girl who was standing at the corner when you were talking to me yesterday?",
    "Gộp 2 câu bằng mệnh đề quan hệ xác định với **who/that** (mạo từ *the girl*).",
    [
      "the girl that was standing at the corner when you were talking to me yesterday?",
      "the girl standing at the corner when you were talking to me yesterday?",
    ]
  ),
  mk(
    112,
    "John has done the homework for tomorrow English class since this morning.",
    "The homework",
    "for tomorrow English class has been done by John since this morning",
    "Câu bị động hiện tại hoàn thành: **S + has/have + been + V3/ed (+ by O)**."
  ),
  mk(
    113,
    "We found a small café while walking around the city.",
    "We came",
    "across a small café while walking around the city",
    "**find (by chance)** = **come across** (tình cờ bắt gặp)."
  ),
  mk(
    114,
    "The managers are going to complete the action plan by June.",
    "The action plan is",
    "going to be completed by the managers by June",
    "Câu bị động tương lai gần: **is going to be + V3/ed**.",
    ["going to be completed by June by the managers", "going to be completed by June"]
  ),
  mk(
    115,
    "Does she usually lose her way in this crowded city?",
    "She",
    "usually loses her way in this crowded city, doesn't she?",
    "Chuyển câu hỏi Yes/No → câu hỏi đuôi khẳng định + **doesn't she?**",
    ["usually gets lost in this crowded city, doesn't she?"]
  ),
  mk(
    116,
    "The visit to remote village was delayed because of the flood.",
    "The flood caused",
    "a delay in the visit to remote village",
    "**was delayed because of** → **caused a delay in / caused the visit to be delayed**.",
    [
      "the delay of the visit to remote village",
      "the visit to remote village to be delayed",
    ]
  ),
  mk(
    117,
    "We arrive late, so we can’t enjoy the opening of the concert.",
    "If",
    "we didn't arrive late, we could enjoy the opening of the concert",
    "Câu điều kiện loại 2 trái với hiện tại: **If + S + didn't V, S + could/would + V**.",
    [
      "we arrived on time, we could enjoy the opening of the concert",
      "we arrived early, we could enjoy the opening of the concert",
      "we didn't arrive late, we would enjoy the opening of the concert",
    ]
  ),
  mk(
    118,
    "This is the first time the school has held an annual spring festival.",
    "The school",
    "has never held an annual spring festival before",
    "**This is the first time S + has + V3/ed** = **S + has never + V3/ed ... before**."
  ),
  mk(
    119,
    "I will lend you the camera if you promise to get it back to me.",
    "As",
    "long as you promise to get the camera back to me, I will lend it to you",
    "**if** = **as long as** (miễn là).",
    ["long as you promise to give it back to me, I will lend you the camera"]
  ),
  mk(
    120,
    "Our parents are responsible for bringing us up.",
    "It is our",
    "parents' responsibility to bring us up",
    "**S + be responsible for + V-ing** = **It is sb's responsibility to + V**."
  ),
];

const RAW_REWRITE_TESTS: SkillTestSet[] = [
  {
    id: "rw-1",
    skill: "rewrite",
    label: "Đề 1",
    title: "Bứt phá viết câu — Đề 1 (Câu 1–25)",
    description: "25 câu tự luận viết lại câu (gồm suggested, phrasal verbs, bị động, điều kiện, so sánh) · 60 phút.",
    durationMinutes: 60,
    questions: ALL_REWRITE_QUESTIONS.slice(0, 25),
  },
  {
    id: "rw-2",
    skill: "rewrite",
    label: "Đề 2",
    title: "Bứt phá viết câu — Đề 2 (Câu 26–50)",
    description: "25 câu tự luận viết lại câu (so...that, used to, câu tường thuật, unless, phrasal verbs) · 60 phút.",
    durationMinutes: 60,
    questions: ALL_REWRITE_QUESTIONS.slice(25, 50),
  },
  {
    id: "rw-3",
    skill: "rewrite",
    label: "Đề 3",
    title: "Bứt phá viết câu — Đề 3 (Câu 51–75)",
    description: "25 câu tự luận viết lại câu (wish, mệnh đề quan hệ, in spite of, such...that, so as to) · 60 phút.",
    durationMinutes: 60,
    questions: ALL_REWRITE_QUESTIONS.slice(50, 75),
  },
  {
    id: "rw-4",
    skill: "rewrite",
    label: "Đề 4",
    title: "Bứt phá viết câu — Đề 4 (Câu 76–100)",
    description: "25 câu tự luận viết lại câu (so sánh nhất, điều kiện loại 2, wish quá khứ, tường thuật Yes/No) · 60 phút.",
    durationMinutes: 60,
    questions: ALL_REWRITE_QUESTIONS.slice(75, 100),
  },
  {
    id: "rw-5",
    skill: "rewrite",
    label: "Đề 5",
    title: "Bứt phá viết câu — Đề 5 (Câu 101–120)",
    description: "20 câu tự luận viết lại câu (bị động, câu hỏi đuôi, as long as, mệnh đề quan hệ, phrasal verbs) · 60 phút.",
    durationMinutes: 60,
    questions: ALL_REWRITE_QUESTIONS.slice(100, 120),
  },
];

export const REWRITE_TESTS: SkillTestSet[] = shuffleSkillTestSets(
  RAW_REWRITE_TESTS,
  "2k12-rewrite-shuffled-v1"
);
