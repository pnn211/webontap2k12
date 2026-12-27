import type { DictionaryEntry, QuestionItem } from "@/types";
import type { SkillTestSet } from "./engPronunciation";
import { shuffleSkillTestSets } from "@/lib/shuffleSkillSets";

const mk = (
  n: number,
  dictEntry: DictionaryEntry,
  prompt: string,
  answer: string,
  solution: string,
  acceptedAnswers?: string[]
): QuestionItem => ({
  id: `dict-${n}`,
  subject: "anh",
  category: "dictionary",
  difficulty: n <= 20 ? "easy" : n <= 40 ? "medium" : "hard",
  qtype: "input",
  prompt,
  answer,
  acceptedAnswers,
  dictEntry,
  solution,
  sourceLabel: `Từ điển · ${dictEntry.word} · Câu ${n}`,
});

/* ==================== 30 DICTIONARY ENTRIES (Pages 75–85) ==================== */

const ORGANIZE: DictionaryEntry = {
  word: "organize",
  phonetic: "/ˈɔːrɡənaɪz/",
  pos: "verb",
  definitions: [
    {
      meaning: "[transitive] organize something to make all the arrangements for something to happen or be provided",
      examples: [
        "He helped to **organize** various **events**.",
        "to **organize a conference/meeting**",
        "to **organize a protest/demonstration/rally**",
        "She's on the **organizing committee** for the tournament.",
      ],
    },
  ],
};

const GOVERNMENT: DictionaryEntry = {
  word: "government",
  phonetic: "/ˈɡʌvərnmənt/",
  pos: "noun",
  definitions: [
    {
      meaning: "[countable + singular or plural verb] the group of people who are responsible for controlling a country or a state",
      examples: [
        "to **lead/form a government**",
        "EU **national governments**",
        "the Nebraska **state government**",
        "Ontario's new **provincial government**",
        "The country still has an **interim government**.",
        "This was a decision taken by the **government of the day**.",
        "the three **branches** of the US **government**",
        "**government officials/ministers/employees**",
      ],
    },
  ],
};

const QUALITY: DictionaryEntry = {
  word: "quality",
  phonetic: "/ˈkwɒləti/",
  pos: "noun",
  definitions: [
    {
      meaning: "[uncountable, countable] the standard of something when it is compared to other things like it; how good or bad something is",
      examples: [
        "**Improving the quality** of care for nursing home residents is a priority.",
        "**of… quality** — The soil here is of **poor quality**.",
        "The food is fresh and of **good quality**.",
        "His goal was of **top quality**.",
        "goods of a **high quality**",
        "**high-quality** goods",
        "**in quality** — a decline in water quality",
        "We have seen a marked **improvement in the quality** of service provided.",
      ],
    },
  ],
};

const CONTEXT: DictionaryEntry = {
  word: "context",
  phonetic: "/ˈkɒntekst/",
  pos: "noun",
  definitions: [
    {
      meaning: "the situation in which something happens and that helps you to understand it",
      examples: [
        "to examine the **wider/broader context** of the war",
        "the **historical/cultural/social context**",
        "in a context — This kind of propaganda is used **in** many different **contexts**.",
        "Institutions **provide a context** in which individuals can take on different roles.",
        "in/within the context of something — This speech needs to be set **in the context** of Britain in the 1960s.",
        "in context — His decision can only be understood **in context**.",
        "I think it's important to **put this into context**.",
      ],
    },
  ],
};

const DISEASE: DictionaryEntry = {
  word: "disease",
  phonetic: "/dɪˈziːz/",
  pos: "noun",
  definitions: [
    {
      meaning: "[uncountable, countable] an illness affecting humans, animals or plants, often caused by infection",
      examples: [
        "**heart/lung/liver disease**",
        "In 19th-century England, **infectious diseases** were the principal cause of death.",
        "**chronic diseases** such as obesity and diabetes",
        "health measures to prevent the **spread of disease**",
        "Smoking increases the **risk of heart disease**.",
        "Sailors who ate no fresh food **contracted the disease**.",
        "It's better to **prevent disease** by ensuring a clean water supply.",
      ],
    },
  ],
};

const ASSUMPTION: DictionaryEntry = {
  word: "assumption",
  phonetic: "/əˈsʌmpʃn/",
  pos: "noun",
  definitions: [
    {
      meaning: "1. [countable] a belief or feeling that something is true or that something will happen, although there is no proof",
      examples: [
        "an **underlying/implicit assumption**",
        "We are working **on the assumption that** everyone invited will turn up.",
        "It was impossible to **make assumptions about** people's reactions.",
      ],
    },
    {
      meaning: "2. [countable, uncountable] assumption of something (formal) the act of taking or beginning to have power or responsibility",
      examples: ["their **assumption of power/control**"],
    },
  ],
};

const RESOURCE: DictionaryEntry = {
  word: "resource",
  phonetic: "/rɪˈsɔːs/",
  pos: "noun",
  definitions: [
    {
      meaning: "[countable, usually plural] a supply of something that a country, an organization or a person has and can use, especially to increase their wealth",
      examples: [
        "the exploitation of minerals and other **natural resources**",
        "They promote the use of **renewable resources** like soybean oil.",
        "**water/mineral/energy resources**",
        "The school does the best it can with **limited resources** (= money).",
        "a **valuable/precious/scarce resource**",
        "Think carefully about how you **allocate resources**.",
        "We agreed to **pool our resources** (= so that everyone gives something).",
        "Police have had to **devote** more **resources** to these cases.",
      ],
    },
  ],
};

const IMAGINATION: DictionaryEntry = {
  word: "imagination",
  phonetic: "/ɪˌmædʒɪˈneɪʃn/",
  pos: "noun",
  definitions: [
    {
      meaning: "[uncountable, countable] the ability to create pictures in your mind; the part of your mind that does this",
      examples: [
        "a **vivid/fertile imagination**",
        "He **has no imagination**.",
        "It doesn't **take much imagination** to guess what she meant.",
        "I won't tell you his reaction—I'll **leave that to your imagination**.",
        "The new policies appear to have **captured the imagination** of the public.",
        "in your imagination — Nobody hates you—it's all **in your imagination**.",
        "This is an image which persists **in the popular imagination**.",
        "(informal) **Use your imagination!**",
      ],
    },
  ],
};

const DISCUSSION: DictionaryEntry = {
  word: "discussion",
  phonetic: "/dɪˈskʌʃn/",
  pos: "noun",
  definitions: [
    {
      meaning: "a conversation about somebody/something; the process of discussing somebody/something",
      examples: [
        "discussion with somebody (about somebody/something) — We **had a discussion with** them about the differences between Britain and the US.",
        "discussion about somebody/something — A lively **discussion** followed **about** whether he should be allowed to join the club.",
        "discussion on something — The pair held informal **discussions on** a number of topics.",
        "discussion around something — The exhibition offers opportunities for frank **discussions around** sensitive issues.",
        "discussion of something — We want to encourage public **discussion of** mental health issues.",
        "discussion among/between A and B (about somebody/something) — There was some **discussion among** reviewers about this film.",
        "under discussion — The plans have been **under discussion** (= being talked about) for a year now.",
      ],
    },
  ],
};

const COMPARISON: DictionaryEntry = {
  word: "comparison",
  phonetic: "/kəmˈpærɪsn/",
  pos: "noun",
  definitions: [
    {
      meaning: "[uncountable] the process of comparing two or more people or things",
      examples: [
        "comparison with somebody/something — **Comparison with** other oil-producing countries is extremely interesting.",
        "The two situations **bear no comparison** (= they are not at all similar).",
        "for comparison — I enclose the two plans **for comparison**.",
        "You can **draw comparisons** with the situation in Ireland (= say how the two situations are similar).",
        "There is no published information that would allow a **direct comparison** with other regions or countries.",
      ],
    },
  ],
};

const IMPORTANCE: DictionaryEntry = {
  word: "importance",
  phonetic: "/ɪmˈpɔːtns/",
  pos: "noun",
  definitions: [
    {
      meaning: "[uncountable] the quality of being important",
      examples: [
        "She **stressed the importance** of careful preparation.",
        "to **emphasize/highlight the importance** of something",
        "He **understands the importance** of getting the details right.",
        "They **attach** great **importance** to the project.",
        "the **relative importance** of the two ideas",
        "of importance (to somebody) — It's a matter of the **utmost importance** to me.",
        "to be of **paramount/vital importance**",
      ],
    },
  ],
};

const INVITATION: DictionaryEntry = {
  word: "invitation",
  phonetic: "/ˌɪnvɪˈteɪʃn/",
  pos: "noun",
  definitions: [
    {
      meaning: "[countable] a spoken or written request to somebody to do something or to go somewhere",
      examples: [
        "to **issue/extend an invitation**",
        "to **accept/turn down/decline an invitation**",
        "invitation to something — I **received an invitation** to the party.",
        "invitation for something — She repeated her **invitation for** dinner at her place.",
        "invitation from somebody/something — We got a wedding **invitation from** Alex and Chris.",
        "invitation to do something — I have an **open invitation** to visit my friend in Japan.",
      ],
    },
  ],
};

const REDUCTION: DictionaryEntry = {
  word: "reduction",
  phonetic: "/rɪˈdʌkʃn/",
  pos: "noun",
  definitions: [
    {
      meaning: "[countable, uncountable] an act of making something less or smaller; the state of being made less or smaller",
      examples: [
        "reduction in something — This year has seen a 33% **reduction in the number** of hospital beds available.",
        "a drastic **reduction in costs**",
        "Business is improving following the **reduction in** interest **rates**.",
        "a **significant/substantial reduction** in spending",
        "The report recommends **further reductions** in air and noise emissions.",
        "Concern over global warming has not **led to a reduction** in the use of oil and gas.",
      ],
    },
  ],
};

const DISASTER: DictionaryEntry = {
  word: "disaster",
  phonetic: "/dɪˈzɑːstə(r)/",
  pos: "noun",
  definitions: [
    {
      meaning: "1. [countable] an unexpected event, such as a very bad accident, a flood or a fire, that kills a lot of people or causes a lot of damage (synonym: catastrophe)",
      examples: [
        "in a disaster — Thousands died **in the disaster**.",
        "They provided more than $2.3 billion in **disaster relief**.",
        "Given the threat of earthquake, we recognized the need for **disaster recovery** centres.",
      ],
    },
    {
      meaning: "2. [countable, uncountable] a very bad situation that causes problems",
      examples: [
        "**Disaster struck** when the wheel came off.",
        "disaster for somebody — The discovery of the disease among sheep **spells** financial **disaster** for farmers.",
        "Letting her organize the party is a **recipe for disaster**.",
      ],
    },
  ],
};

const DECISION: DictionaryEntry = {
  word: "decision",
  phonetic: "/dɪˈsɪʒn/",
  pos: "noun",
  definitions: [
    {
      meaning: "[countable] a choice or judgement that you make after thinking and talking about what is the best thing to do",
      examples: [
        "I think I've **made** the right **decision**.",
        "No **decisions** have yet been **taken**.",
        "decision on something — We need a **decision on** this by next week.",
        "decision about something — I will consult colleagues before making a **final decision** about how to proceed.",
        "We must **come to a decision** about what to do next.",
        "We finally **reached a decision** (= decided after some difficulty).",
        "decision to do something — Who made the **decision to** go ahead with the project?",
        "Choosing a college is a **big decision** for students and their families.",
        "a **difficult/tough/hard decision**",
        "It is almost impossible for the average person to make an **informed decision** (= one based on evidence).",
        "The government plans to **appeal against the decision** in the High Court.",
        "(North American English) to **appeal the decision**",
      ],
    },
  ],
};

const VICTIM: DictionaryEntry = {
  word: "victim",
  phonetic: "/ˈvɪktɪm/",
  pos: "noun",
  definitions: [
    {
      meaning: "a person who has been attacked, injured or killed as the result of a crime, a disease, an accident, etc.",
      examples: [
        "**shooting/murder victims**",
        "**flood/crash/accident victims**",
        "an **innocent/unsuspecting victim**",
        "**victims of crime/abuse/violence**",
        "the **alleged victim** of a serious assault",
        "Several countries have pledged millions of dollars to **help the victims** of the tsunami.",
      ],
    },
  ],
};

const COMPETITIVE: DictionaryEntry = {
  word: "competitive",
  phonetic: "/kəmˈpetətɪv/",
  pos: "adjective",
  definitions: [
    {
      meaning: "used to describe a situation in which people or organizations compete against each other",
      examples: [
        "**competitive games/sports**",
        "Graduates have to fight for jobs in an increasingly **competitive market**.",
        "Those businesses are operating in an extremely **competitive environment**.",
        "The company has succeeded in a **highly competitive** industry.",
      ],
    },
  ],
};

const INSTINCT: DictionaryEntry = {
  word: "instinct",
  phonetic: "/ˈɪnstɪŋkt/",
  pos: "noun",
  definitions: [
    {
      meaning: "1. a natural quality that makes people and animals tend to behave in a particular way using the knowledge and abilities that they were born with",
      examples: [
        "She did not seem to have any of the usual **maternal instincts**.",
        "**by instinct** — Children do not know **by instinct** the difference between right and wrong.",
        "instinct (is) to do something — His first **instinct was to** run away.",
        "instinct for (doing) something — Horses have a well-developed **instinct for** fear.",
        "Even at school, he showed he **had an instinct for** (= was naturally good at) business.",
      ],
    },
    {
      meaning: "2. a feeling that makes you do something or believe that something is true, even though it is not based on facts or reason",
      examples: [
        "I've always **trusted my instincts** in the past.",
        "It's best to **follow your** first **instincts** in matters like this.",
        "instinct about somebody/something — Her **instincts about** him had been right.",
        "instinct for… — He had a **gut instinct** for when people were lying to him.",
        "on instinct — I acted purely **on instinct**.",
      ],
    },
  ],
};

const DISCOVERY: DictionaryEntry = {
  word: "discovery",
  phonetic: "/dɪˈskʌvəri/",
  pos: "noun",
  definitions: [
    {
      meaning: "[countable, uncountable] an act or the process of finding somebody/something, or learning about something that was not known about before",
      examples: [
        "Researchers in this field have **made** some important new **discoveries**.",
        "New **scientific discoveries** are being made all the time.",
        "discovery of something — the **discovery of** antibiotics in the twentieth century",
        "He saw life as a **voyage of discovery**.",
        "The film takes us on a **journey of discovery** to different parts of the globe.",
        "discovery that… — She was shocked by the **discovery that** he had been unfaithful.",
        "In 1974 Hawking **made the discovery** (= he discovered) that black holes give off radiation.",
      ],
    },
  ],
};

const ESSENTIAL: DictionaryEntry = {
  word: "essential",
  phonetic: "/ɪˈsenʃl/",
  pos: "adjective",
  definitions: [
    {
      meaning: "completely necessary; extremely important in a particular situation or for a particular activity (synonym: vital)",
      examples: [
        "an **essential part/feature** of something",
        "an **essential element/ingredient/component** of something",
        "The local government is not able to provide **essential services** such as gas, water and electricity.",
        "Vitamins play an **essential role** in many body processes.",
      ],
    },
  ],
};

const ELECTRIC: DictionaryEntry = {
  word: "electric",
  phonetic: "/ɪˈlektrɪk/",
  pos: "adjective",
  definitions: [
    {
      meaning: "[usually before noun] connected with electricity; using, produced by or producing electricity",
      examples: [
        "an **electric car/vehicle**",
        "an **electric guitar**",
        "an **electric light/motor**",
        "an **electric current/charge**",
        "The wind turbine supplies the farm with **electric power**.",
        "Electrically charged particles have **electric fields** around them as a result of their charge.",
      ],
    },
  ],
};

const ECONOMIC: DictionaryEntry = {
  word: "economic",
  phonetic: "/ˌiːkəˈnɒmɪk/",
  pos: "adjective",
  definitions: [
    {
      meaning: "[only before noun] connected with the trade, industry and development of wealth of a country, an area or a society",
      examples: [
        "**economic growth/development**",
        "the worst **economic crisis** since the war",
        "There will be no quick **economic recovery**.",
        "the government's **economic policy**",
      ],
    },
  ],
};

const POPULAR: DictionaryEntry = {
  word: "popular",
  phonetic: "/ˈpɒpjələ(r)/",
  pos: "adjective",
  definitions: [
    {
      meaning: "liked or enjoyed by a large number of people",
      examples: [
        "Andalucia is a **popular tourist destination**.",
        "an **extremely/immensely popular** TV show",
        "This annual event is **wildly popular**.",
        "The use of case studies has become **increasingly popular** in higher education.",
        "popular with somebody — These policies are unlikely to **prove popular** with middle-class voters.",
        "popular among somebody — Pizza is more **popular among** younger adults.",
      ],
    },
  ],
};

const ADVANCE: DictionaryEntry = {
  word: "advance",
  phonetic: "/ədˈvɑːns/",
  pos: "noun",
  definitions: [
    {
      meaning: "progress or a development in a particular activity or area of understanding",
      examples: [
        "We live in an age of rapid **technological advance**.",
        "advance in something — Recent **advances in technology** have made the procedure safe.",
        "advance on something — an **advance on** the existing techniques",
        "advance towards something — an **advance towards** a better understanding",
      ],
    },
  ],
};

const CONSTRUCTION: DictionaryEntry = {
  word: "construction",
  phonetic: "/kənˈstrʌkʃn/",
  pos: "noun",
  definitions: [
    {
      meaning: "[uncountable] the process or method of building or making something, especially roads, buildings, bridges, etc.",
      examples: [
        "the costs of road **construction** and maintenance",
        "under construction — Our new offices are still **under construction** (= being built).",
        "during construction — Ethernet cabling was installed **during construction**.",
        "the **construction industry**",
        "**construction work/workers**",
        "a **construction company/firm**",
        "**construction projects/costs/materials**",
      ],
    },
  ],
};

const POWERFUL: DictionaryEntry = {
  word: "powerful",
  phonetic: "/ˈpaʊərfl/",
  pos: "adjective",
  definitions: [
    {
      meaning: "(of people) being able to control and influence people and events (synonym: influential)",
      examples: [
        "an **incredibly powerful** organization",
        "The US remains the most **powerful nation** in the world.",
        "She is still a **powerful figure** in the party.",
        "Europe has **become** increasingly **powerful** on the world stage.",
      ],
    },
  ],
};

const SAVING: DictionaryEntry = {
  word: "saving",
  phonetic: "/ˈseɪvɪŋ/",
  pos: "noun",
  definitions: [
    {
      meaning: "1. [countable] an amount of something such as time or money that you do not need to use or spend",
      examples: [
        "saving of something — Buy three and make a **saving of** 55p.",
        "saving on something — With the new boiler you can make big **savings on** fuel bills.",
        "The company reported **cost savings** of about $29 million during the second quarter.",
        "The new building enjoys **energy savings** of 25 percent annually.",
      ],
    },
    {
      meaning: "2. savings [plural] money that you have saved, especially in a bank, etc.",
      examples: [
        "She spent her entire **life savings** (= all the money she had saved throughout her life) to furnish and equip the house.",
        "He's living off his **retirement savings**.",
      ],
    },
  ],
};

const EFFECT: DictionaryEntry = {
  word: "effect",
  phonetic: "/ɪˈfekt/",
  pos: "noun",
  definitions: [
    {
      meaning: "[countable, uncountable] a change that somebody/something causes in somebody/something else; a result",
      examples: [
        "The results show a statistically **significant effect**.",
        "effect on somebody/something — Her tears **had no effect** on him.",
        "Modern farming methods can have an **adverse effect** on the environment.",
        "Farms can have both **positive and negative effects** on the community.",
        "Despite her ordeal, she seems to have suffered no **ill effects**.",
        "effect upon somebody/something — The study examines architecture and its **effect upon** people's lives.",
        "I can certainly **feel the effects of** too many late nights.",
        "effect of doing something — Her criticisms **had the effect of** discouraging him completely.",
        "to learn to distinguish between **cause and effect**",
      ],
    },
  ],
};

const DESIRE: DictionaryEntry = {
  word: "desire",
  phonetic: "/dɪˈzaɪə(r)/",
  pos: "noun",
  definitions: [
    {
      meaning: "[countable] a strong wish to have or do something",
      examples: [
        "He now had enough money to **satisfy** all his **desires**.",
        "**desire for something** — a **strong desire** for power/revenge",
        "**desire to do something** — She has a burning desire to be an artist.",
        "(formal) I **have no desire** (= I do not want) to discuss the matter further.",
        "He has **expressed a desire** to see you.",
      ],
    },
  ],
};

const CHALLENGE: DictionaryEntry = {
  word: "challenge",
  phonetic: "/ˈtʃælɪndʒ/",
  pos: "noun",
  definitions: [
    {
      meaning: "a new or difficult task that tests somebody's ability and skill",
      examples: [
        "a **tough/major/significant challenge**",
        "The role will be the **biggest challenge** of his acting career.",
        "She still **faces many challenges** (= has to deal with them).",
        "Destruction of the environment is one of the most **serious challenges** we face.",
        "The **greatest challenge** facing the region is unemployment.",
        "Rapid industrialization **presents** both **challenges** and opportunities.",
        "challenge of something — Countries need to work together to **address the challenge** of climate change.",
        "Schools must **meet the challenge of** new technology (= deal with it successfully).",
      ],
    },
  ],
};

/* ==================== 6 TESTS × 5 WORDS (= 10 QUESTIONS/TEST) ==================== */

const RAW_DICTIONARY_TESTS: SkillTestSet[] = [
  {
    id: "dict-test-1",
    skill: "dictionary",
    label: "Đề 1",
    title: "Từ điển — Đề 1 (5 từ · Câu 1–10)",
    description: "5 mục từ: organize, government, quality, context, disease (10 câu điền cụm từ).",
    durationMinutes: 25,
    questions: [
      mk(1, ORGANIZE, "During the COVID-19 pandemic, the company had to ____________________________ online to honor the best employees of the year while also ensuring their safety.", "organize an event", "Theo mục từ **organize**: *organize various events* → sau *had to* cần V nguyên mẫu: **organize an event** / **organize a meeting**.", ["organize a meeting", "organize events", "organize a conference"]),
      mk(2, ORGANIZE, "At the research center, the ____________________________ discussed innovative solutions for environmental sustainability.", "organizing committee", "Theo ví dụ cuối mục từ **organize**: *She's on the **organizing committee*** → **organizing committee** (ban tổ chức)."),
      mk(3, GOVERNMENT, "To address global challenges, international organizations must collaborate with _________________________ to implement sustainable policies and regulations.", "national governments", "Theo mục từ **government**: *national governments* (chính phủ các quốc gia).", ["governments", "state governments"]),
      mk(4, GOVERNMENT, "____________________________ in the education sector are discussing new policies to improve the quality of public schools.", "government officials", "Theo mục từ **government**: *government officials/ministers/employees* → **Government officials** (các quan chức chính phủ).", ["government ministers", "government employees"]),
      mk(5, QUALITY, "The street vendor was struggling with making a living as many people believed their products were of ____________________________ and not worth the money.", "poor quality", "Theo mục từ **quality**: *of **poor quality*** (chất lượng kém).", ["low quality"]),
      mk(6, QUALITY, "Despite being popular, each of the band's live performance often differ ____________________________, which disappointed multiple supporting fans.", "in quality", "Theo mục từ **quality**: *differ **in quality*** (khác nhau về chất lượng)."),
      mk(7, CONTEXT, "The teacher used real-world examples to ____________________________ for students to better understand economic theories.", "put this into context", "Theo mục từ **context**: *put this into context* (đặt vào bối cảnh thực tế để dễ hiểu).", ["provide a context", "put them into context"]),
      mk(8, CONTEXT, "Archaeologists analyze ancient ruins to understand the ____________________________ of past civilizations, such as their major events, political systems, and influential leaders.", "historical context", "Theo mục từ **context**: *the **historical**/cultural/social **context*** → **historical context** (bối cảnh lịch sử)."),
      mk(9, DISEASE, "Being overweight increases the risk of developing ____________________________ such as diabetes, heart disease, and stroke.", "chronic diseases", "Theo mục từ **disease**: *chronic diseases such as obesity and diabetes* → **chronic diseases** (các bệnh mãn tính)."),
      mk(10, DISEASE, "Governments should implement stricter health policies to ____________________________ caused by poor nutrition and sedentary lifestyles.", "prevent disease", "Theo mục từ **disease**: *prevent disease* / *prevent the spread of disease*.", ["prevent diseases", "prevent the spread of disease"]),
    ],
  },
  {
    id: "dict-test-2",
    skill: "dictionary",
    label: "Đề 2",
    title: "Từ điển — Đề 2 (5 từ · Câu 11–20)",
    description: "5 mục từ: assumption, resource, imagination, discussion, comparison (10 câu điền cụm từ).",
    durationMinutes: 25,
    questions: [
      mk(11, ASSUMPTION, "The sudden ____________________________ by the new management caused a lot of uncertainty among the employees.", "assumption of power", "Theo nghĩa 2 mục từ **assumption**: *their **assumption of power/control*** → **assumption of power**.", ["assumption of control"]),
      mk(12, ASSUMPTION, "It's unfair to ____________________________ someone based on their appearance or first impressions.", "make assumptions about", "Theo nghĩa 1 mục từ **assumption**: *make assumptions about people's reactions* → **make assumptions about**."),
      mk(13, RESOURCE, "Water is a ____________________________ in many parts of the world, making conservation efforts crucial for future generations.", "precious resource", "Theo mục từ **resource**: *a valuable/precious/**scarce resource***.", ["scarce resource", "valuable resource"]),
      mk(14, RESOURCE, "The school has ____________________________, so it cannot build a new library.", "limited resources", "Theo mục từ **resource**: *with **limited resources** (= money)* → **limited resources**."),
      mk(15, IMAGINATION, "One of my best friends, Lily, has such a ____________________________ that she consistently comes up with the most creative stories.", "vivid imagination", "Theo mục từ **imagination**: *a **vivid/fertile imagination*** → **vivid imagination**.", ["fertile imagination"]),
      mk(16, IMAGINATION, "To solve this problem, you need to ____________________________ and think outside the box for a creative solution.", "use your imagination", "Theo mục từ **imagination**: *Use your imagination!* → **use your imagination**."),
      mk(17, DISCUSSION, "The new policy is currently ____________________________, and a final decision will be made next week.", "under discussion", "Theo mục từ **discussion**: *The plans have been **under discussion*** → **under discussion** (đang được thảo luận)."),
      mk(18, DISCUSSION, "The scientists ____________________________ on the implications of their recent discoveries.", "held informal discussions", "Theo mục từ **discussion**: *held informal discussions on a number of topics*.", ["had a discussion", "held discussions"]),
      mk(19, COMPARISON, "We can ____________________________ between the 2008 and current crises since both stem from market instability.", "draw comparisons", "Theo mục từ **comparison**: *You can **draw comparisons** with...* → **draw comparisons**."),
      mk(20, COMPARISON, "The two singers ___________________________, as one clearly outshines the other in talent.", "bear no comparison", "Theo mục từ **comparison**: *The two situations **bear no comparison*** (hoàn toàn không thể so sánh được)."),
    ],
  },
  {
    id: "dict-test-3",
    skill: "dictionary",
    label: "Đề 3",
    title: "Từ điển — Đề 3 (5 từ · Câu 21–30)",
    description: "5 mục từ: importance, invitation, reduction, disaster, decision (10 câu điền cụm từ).",
    durationMinutes: 25,
    questions: [
      mk(21, IMPORTANCE, "She truly ____________________________ of time management in achieving success.", "understands the importance", "Theo mục từ **importance**: *He **understands the importance** of...* → **understands the importance**.", ["stresses the importance", "emphasizes the importance"]),
      mk(22, IMPORTANCE, "The study aims to determine the ____________________________ of diet and exercise in maintaining good health.", "relative importance", "Theo mục từ **importance**: *the **relative importance** of the two ideas* → **relative importance**."),
      mk(23, INVITATION, "She politely _________________________ an invitation to the wedding, as she would be out of town that weekend.", "turned down", "Theo mục từ **invitation**: *to accept/**turn down/decline** an invitation* → quá khứ **turned down** / **declined**.", ["declined"]),
      mk(24, INVITATION, "She was really happy when having a chance to get an _________________________ the company to interview for the position.", "invitation from", "Theo mục từ **invitation**: ***invitation from** somebody/something* → **invitation from**."),
      mk(25, REDUCTION, "The new policy led consequently to a ____________________________ across all departments.", "reduction in spending", "Theo mục từ **reduction**: *a significant/substantial **reduction in spending*** / *reduction in costs*.", ["substantial reduction in spending", "drastic reduction in costs", "reduction in costs"]),
      mk(26, REDUCTION, "We are looking for a ________________________ in expenses by automating some of our processes.", "drastic reduction", "Theo mục từ **reduction**: *a **drastic reduction** in costs* → **drastic reduction** / **significant reduction**.", ["significant reduction", "substantial reduction", "reduction"]),
      mk(27, DISASTER, "The organization quickly mobilized supplies for ________________________ after the hurricane devastated the coastal towns.", "disaster relief", "Theo mục từ **disaster**: *in **disaster relief*** (cứu trợ thiên tai)."),
      mk(28, DISASTER, "When _________________________, the community came together to help those in need and start rebuilding.", "disaster struck", "Theo nghĩa 2 mục từ **disaster**: ***Disaster struck** when...* (thảm họa ập đến)."),
      mk(29, DECISION, "The judge _________________________ after reviewing all the evidence presented in court.", "made a decision", "Theo mục từ **decision**: *made the right decision* / *reached a decision*.", ["reached a decision", "made the decision", "came to a decision"]),
      mk(30, DECISION, "Before choosing a university, students should visit campuses and talk to alumni to make an _________________________.", "informed decision", "Theo mục từ **decision**: *make an **informed decision*** (quyết định sáng suốt dựa trên thông tin)."),
    ],
  },
  {
    id: "dict-test-4",
    skill: "dictionary",
    label: "Đề 4",
    title: "Từ điển — Đề 4 (5 từ · Câu 31–40)",
    description: "5 mục từ: victim, competitive, instinct, discovery, essential (10 câu điền cụm từ).",
    durationMinutes: 25,
    questions: [
      mk(31, VICTIM, "The government launched an emergency fund to _________________________ of the devastating fire.", "help the victims", "Theo ví dụ cuối mục từ **victim**: *to **help the victims** of the tsunami* → **help the victims**."),
      mk(32, VICTIM, "After the heavy rains, shelters were opened to house every _________________________ in need of assistance.", "flood victim", "Theo mục từ **victim**: *flood/crash/accident victims* → sau *every* cần danh từ số ít: **flood victim**.", ["innocent victim", "victim"]),
      mk(33, COMPETITIVE, "The company had to lower its prices to survive in such a _________________________.", "competitive market", "Theo mục từ **competitive**: *in an increasingly **competitive market*** → **competitive market**.", ["highly competitive industry", "competitive industry", "competitive environment"]),
      mk(34, COMPETITIVE, "She got the job even though the position was _________________________.", "extremely competitive", "Theo mục từ **competitive**: *extremely/highly competitive* → **extremely competitive**.", ["highly competitive", "increasingly competitive", "competitive"]),
      mk(35, INSTINCT, "Despite all the evidence pointing to a different conclusion, his _______________________ told him not to trust the new business partner.", "gut instinct", "Theo nghĩa 2 mục từ **instinct**: *a **gut instinct*** (linh cảm mách bảo).", ["first instinct", "instinct"]),
      mk(36, INSTINCT, "She reached out to catch the falling glass ________________________, preventing it from shattering on the floor.", "by instinct", "Theo nghĩa 1 & 2 mục từ **instinct**: ***by instinct*** / ***on instinct*** (theo bản năng).", ["on instinct", "purely on instinct"]),
      mk(37, DISCOVERY, "_________________________ leads him to question everything he thought he knew, opening his mind to new possibilities.", "A journey of discovery", "Theo mục từ **discovery**: *a **journey of discovery*** / *a voyage of discovery*.", ["journey of discovery", "a voyage of discovery", "voyage of discovery"]),
      mk(38, DISCOVERY, "Through _________________________, researchers have been able to unlock the mysteries of the human genome.", "scientific discoveries", "Theo mục từ **discovery**: *New **scientific discoveries** are being made all the time*.", ["new scientific discoveries", "discovery"]),
      mk(39, ESSENTIAL, "Communication plays an _________________________ in building strong relationships.", "essential role", "Theo mục từ **essential**: *play an **essential role** in...* → **essential role** (vai trò thiết yếu).", ["essential part"]),
      mk(40, ESSENTIAL, "In Western countries, electricity, gas and water are not luxury but _________________________.", "essential services", "Theo mục từ **essential**: *provide **essential services** such as gas, water and electricity* → **essential services**."),
    ],
  },
  {
    id: "dict-test-5",
    skill: "dictionary",
    label: "Đề 5",
    title: "Từ điển — Đề 5 (5 từ · Câu 41–50)",
    description: "5 mục từ: electric, economic, popular, advance, construction (10 câu điền cụm từ).",
    durationMinutes: 25,
    questions: [
      mk(41, ELECTRIC, "An _________________________ is generated when electrons move through a conductor.", "electric current", "Theo mục từ **electric**: *an **electric current**/charge* → **electric current** (dòng điện)."),
      mk(42, ELECTRIC, "People use _________________________ in touch screen technology to detect the position of a user's finger on the screen.", "electric fields", "Theo mục từ **electric**: *have **electric fields** around them* → **electric fields** (điện trường).", ["electric field"]),
      mk(43, ECONOMIC, "Tourism can contribute significantly to a country's ________________________.", "economic growth", "Theo mục từ **economic**: ***economic growth/development*** → **economic growth** / **economic development**.", ["economic development"]),
      mk(44, ECONOMIC, "A large number of small businesses were forced to come to bankruptcy during the _________________________.", "economic crisis", "Theo mục từ **economic**: *the worst **economic crisis*** → **economic crisis** (khủng hoảng kinh tế)."),
      mk(45, POPULAR, "Surprisingly, that singer became _________________________ after her debut album was broadcast live internationally.", "wildly popular", "Theo mục từ **popular**: *immensely/extremely/**wildly popular*** → **wildly popular**.", ["immensely popular", "extremely popular", "increasingly popular", "popular"]),
      mk(46, POPULAR, "The new policy of university _________________________ among students as it allowed more flexible class schedules.", "proved popular", "Theo mục từ **popular**: *prove popular with/among...* → quá khứ **proved popular**.", ["became popular", "was popular"]),
      mk(47, ADVANCE, "Recent _________________________ in digital communication have dramatically transformed the way individuals interact.", "advances", "Theo mục từ **advance**: *Recent **advances** in technology...* → **advances** (những tiến bộ)."),
      mk(48, ADVANCE, "The nation has been making consistent _________________________ long-term financial and social stability.", "advances towards", "Theo mục từ **advance**: *advance **towards** something* → **advances towards** / **advance towards**.", ["advance towards"]),
      mk(49, CONSTRUCTION, "Several major highways remain ________________________, causing significant delays for commuters.", "under construction", "Theo mục từ **construction**: *are still **under construction*** (đang được thi công)."),
      mk(50, CONSTRUCTION, "The ________________________ plays a vital role in economic development, especially in urban areas.", "construction industry", "Theo mục từ **construction**: *the **construction industry*** (ngành xây dựng)."),
    ],
  },
  {
    id: "dict-test-6",
    skill: "dictionary",
    label: "Đề 6",
    title: "Từ điển — Đề 6 (5 từ · Câu 51–60)",
    description: "5 mục từ: powerful, saving, effect, desire, challenge (10 câu điền cụm từ).",
    durationMinutes: 25,
    questions: [
      mk(51, POWERFUL, "The United States is considered a _________________________ in both economic and military terms.", "powerful nation", "Theo mục từ **powerful**: *the most **powerful nation** in the world* → **powerful nation**."),
      mk(52, POWERFUL, "He dreamed that one day his country would _________________________ and respected worldwide.", "become increasingly powerful", "Theo mục từ **powerful**: *has **become increasingly powerful** on the world stage*.", ["be powerful", "become powerful"]),
      mk(53, SAVING, "_________________________ are essential for ensuring a comfortable and secure future once you stop working.", "Retirement savings", "Theo nghĩa 2 mục từ **saving**: *his **retirement savings*** (tiền tiết kiệm hưu trí).", ["life savings"]),
      mk(54, SAVING, "By using LED bulbs instead of incandescent ones, households can experience considerable _________________________.", "energy savings", "Theo nghĩa 1 mục từ **saving**: *enjoys **energy savings*** (tiết kiệm năng lượng).", ["cost savings"]),
      mk(55, EFFECT, "If not handled properly, the _________________________ of stress can lead to long-term health problems.", "ill effects", "Theo mục từ **effect**: *suffered no **ill effects*** / *negative effects* → **ill effects** / **negative effects**.", ["negative effects", "adverse effects"]),
      mk(56, EFFECT, "The latest educational program implemented has shown _________________________ on student performance and engagement.", "positive effects", "Theo mục từ **effect**: *positive and negative effects* / *significant effect*.", ["a significant effect", "a positive effect", "significant effect"]),
      mk(57, DESIRE, "The new luxury car was an attempt to _________________________, but he soon felt that it didn't bring lasting happiness.", "satisfy his desires", "Theo mục từ **desire**: *to **satisfy all his desires*** → **satisfy his desires** / **satisfy all his desires**.", ["satisfy all his desires"]),
      mk(58, DESIRE, "She has a _________________________ to travel the world and experience different cultures firsthand.", "burning desire", "Theo mục từ **desire**: *a **burning desire** to do something* → **burning desire** (khao khát cháy bỏng).", ["strong desire"]),
      mk(59, CHALLENGE, "In her presentation, she outlined how to _________________________ of managing remote teams effectively.", "meet the challenge", "Theo mục từ **challenge**: ***meet the challenge** of...* (đáp ứng/vượt qua thách thức).", ["address the challenge"]),
      mk(60, CHALLENGE, "The team _________________________ in completing the project on time due to unforeseen delays.", "faced many challenges", "Theo mục từ **challenge**: *faces many challenges (= has to deal with them)* → quá khứ **faced many challenges**.", ["faced challenges", "faces many challenges"]),
    ],
  },
];

export const DICTIONARY_TESTS: SkillTestSet[] = shuffleSkillTestSets(
  RAW_DICTIONARY_TESTS,
  "2k12-dictionary-shuffled-v1"
);
