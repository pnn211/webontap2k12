import type { QuestionItem } from "@/types";
import type { SkillTestSet } from "./engPronunciation";

const mk = (
  passageNum: number,
  qNum: number,
  options: [string, string, string, string],
  correctIndex: number,
  solution: string
): QuestionItem => ({
  id: `clz-${passageNum}-${qNum}`,
  subject: "anh",
  category: "cloze",
  difficulty: passageNum <= 4 ? "easy" : passageNum <= 7 ? "medium" : "hard",
  qtype: "mcq",
  prompt: `Passage ${passageNum} — Chọn từ thích hợp điền vào chỗ trống (${qNum}):`,
  options,
  correctIndex,
  solution,
  sourceLabel: `Đục lỗ · Passage ${passageNum} · Câu ${qNum}`,
});

export const CLOZE_TESTS: SkillTestSet[] = [
  {
    id: "clz-test-1",
    skill: "cloze",
    label: "Đề 1",
    title: "Đục lỗ — Đề 1 (Passage 1 & 2)",
    description: "12 câu điền từ vào đoạn văn về Bill Gates và cách vượt qua áp lực thi cử.",
    durationMinutes: 20,
    passageTitle: "Passage 1 (Bill Gates) & Passage 2 (Exam Stress)",
    passage: `【PASSAGE 1】
Bill Gates is the co-founder of Microsoft, the world’s largest PC software company. He is among the richest people in the world. Bill Gates’ (1) _____________ in computers started when he was a teenager. After high school, he was accepted to top colleges in the USA: Harvard, Yale and Princeton. He chose to go to Harvard to study law.

At Harvard, he (2) _____________ more on his interest in computers than on coursework. He often relaxed by playing video games in Harvard’s computer lab. He left Harvard before graduating as he wanted to open a software company with his friend Paul Allen. However, he later said, “I don’t think dropping (3) _____________ is a good idea.” In 2007, he received an (4) _____________ degree from Harvard. He began his speech by saying this to his father in the audience. “I’ve been waiting for more than 30 years to say this: Dad. I always told you I’d come back and (5) _____________ my degree.” Bill Gates is no longer working full time for Microsoft. He is now, with his wife, running The Bill & Melinda Gates Foundation which aims (6) _____________ healthcare, reduce poverty and promote education all over the world.

【PASSAGE 2】
In an age when technology (1) ________ faster than ever before, many people are being attracted to the idea of success. When we get worried, we often tell ourselves negative things like "I can't do this," "I'm no good," or "I'll fail." It's tough, but try to replace those thoughts with (2) ________ ones like "this worry can't hurt me" or "stay calm, focus - it'll be okay." Thinking about good (3) ________ can help, therefore you should imagine yourself confidently going into an exam, calmly answering each question, and knowing you (4) ________ your best. The pressure to do well in exams can feel heavy, like your whole future depends on your grades.

Parents often want their kids to do great in exams, which can add to the stress. But remember, exams are important, but they're not everything. Many people can (5) ________ in life even if they don’t do great in school.

It's important to know that success doesn't always come from doing well in exams. Success means different things to different people. So instead of just focusing on grades, try to develop a positive attitude, bounce (6) ________ when things get tough and be ready to adapt. These strategies will help you in more than just exams - they'll help you in life.`,
    questions: [
      mk(1, 1, ["discussion", "nature", "concern", "interest"], 3, "Cụm từ **interest in something** = niềm yêu thích / hứng thú với lĩnh vực gì (**D**)."),
      mk(1, 2, ["focused", "attended", "educated", "entertained"], 0, "**focus on** = tập trung vào (**A**)."),
      mk(1, 3, ["in", "off", "out", "through"], 2, "**drop out (of school/college)** = bỏ học giữa chừng (**C**)."),
      mk(1, 4, ["dramatic", "honorary", "unique", "replaceable"], 1, "**honorary degree** = bằng danh dự (**B**)."),
      mk(1, 5, ["get", "take", "have", "make"], 0, "**get my degree** = nhận/lấy bằng tốt nghiệp (**A**)."),
      mk(1, 6, ["improving", "to improve", "to improving", "to be improved"], 1, "**aim to do something** = đặt mục tiêu làm gì (**to improve** — **B**)."),
      mk(2, 1, ["is developing", "developed", "was developed", "had developed"], 0, "Trong thời đại hiện tại (*In an age when...*), diễn tả xu hướng đang diễn ra → thì hiện tại tiếp diễn **is developing** (**A**)."),
      mk(2, 2, ["negative", "positive", "pessimistic", "recognizable"], 1, "Thay thế suy nghĩ tiêu cực (*negative*) bằng suy nghĩ **tích cực** (*positive* — **B**)."),
      mk(2, 3, ["arrangement", "preparation", "outcomes", "attraction"], 2, "Nghĩ về những **kết quả tốt đẹp** (*good outcomes* — **C**)."),
      mk(2, 4, ["tried", "did", "made", "took"], 1, "Cụm cố định **do one's best** = cố gắng hết sức → quá khứ **did** (**B**)."),
      mk(2, 5, ["manage", "succeed", "relate", "predict"], 1, "**succeed in life** = thành công trong cuộc sống (**B**)."),
      mk(2, 6, ["through", "back", "across", "over"], 1, "Cụm **bounce back** = hồi phục / bật dậy mạnh mẽ sau khó khăn (**B**)."),
    ],
  },
  {
    id: "clz-test-2",
    skill: "cloze",
    label: "Đề 2",
    title: "Đục lỗ — Đề 2 (Passage 3 & 4)",
    description: "12 câu điền từ vào đoạn văn về bảo tồn tê giác đen và thiên tai.",
    durationMinutes: 20,
    passageTitle: "Passage 3 (Black Rhino) & Passage 4 (Natural Disasters)",
    passage: `【PASSAGE 3】
When will humans learn from their mistakes? European hunters are responsible for the early decline of black rhino populations. In the past, it was not uncommon for five or six rhinos to be killed in a day for food or simply for amusement. European settlers that (1) __________ in Africa in the early 20th century to colonize and (2) __________ farms and plantations continued this senseless slaughter. Most people regarded rhinos as a pest and exterminated them at all costs in what is one of the saddest states of affairs to affect this species’ existence. We should have really put in measures to (3) __________ this type of behavior, but this never happened. People just turned a (4) __________ eye and that is sad.

“FINISHED.” That was the front-page headline of the UK newspaper, the Guardian, in 1986, accompanied by a full-page photo of two of the amazing creatures. The article said that rhinos were “doomed to disappear from the face of the earth due to man’s folly, greed and neglect” and encouraged readers to support a new (5) __________ organization: WWF that had sought to resurrect this animal’s diminishing numbers. They have been fighting to protect African rhinos ever since. Many activities have stood up for this (6) __________ animal but to no avail. Recent success in black rhino conservation in captivity is heartening, but a lot of work remains to bring the population up to even a fraction of what it once was – and ensure that it stays there.

【PASSAGE 4】
Natural disasters are events that occur suddenly and cause widespread destruction and loss of life. These disasters can take on (1) ____________ forms, including earthquakes, hurricanes, tornadoes, floods, and wildfires. They can strike anywhere in the world, often without warning, and their (2) ____________ can be severe. In this blog post, we will explore the effects of natural disasters.

The effects of natural disasters can be catastrophic, both (3) ____________ human life and property damage. In addition to causing (4) ____________ destruction, natural disasters can also lead to economic and social disruption. For example, Hurricane Katrina, which struck the Gulf Coast of the United States in 2005, caused over $100 billion in damage and (5) ____________ thousands of people from their homes. The earthquake and tsunami that hit Japan in 2011 killed over 15,000 people and caused over $210 billion in damage. Natural disasters can also have long-lasting effects (6) ____________ the environment, such as soil erosion and deforestation.`,
    questions: [
      mk(3, 1, ["are arriving", "arrived", "have arrived", "arrive"], 1, "Mốc thời gian quá khứ *in the early 20th century* → quá khứ đơn **arrived** (**B**)."),
      mk(3, 2, ["nourish", "establish", "maintain", "recognize"], 1, "**establish farms and plantations** = lập/xây dựng trang trại và đồn điền (**B**)."),
      mk(3, 3, ["take up", "put off", "cut out", "turn down"], 2, "**cut out** = loại bỏ / chấm dứt (hành vi xấu) (**C**)."),
      mk(3, 4, ["bright", "blank", "blind", "closed"], 2, "Thành ngữ **turn a blind eye** = nhắm mắt làm ngơ (**C**)."),
      mk(3, 5, ["commercial", "completion", "conversation", "conservation"], 3, "**conservation organization** = tổ chức bảo tồn (như WWF) (**D**)."),
      mk(3, 6, ["aggressive", "precious", "financial", "efficient"], 1, "**precious animal** = loài động vật quý giá (**B**)."),
      mk(4, 1, ["any", "many", "much", "a few"], 1, "**many** + danh từ đếm được số nhiều (*forms*) = nhiều hình thái (**B**)."),
      mk(4, 2, ["improvement", "pattern", "impact", "atmosphere"], 2, "**impact** = tác động / ảnh hưởng nghiêm trọng (**C**)."),
      mk(4, 3, ["in terms of", "in addition to", "in spite of", "in accordance with"], 0, "**in terms of** = xét về mặt (tính mạng con người và thiệt hại tài sản) (**A**)."),
      mk(4, 4, ["inclusive", "spectacular", "widespread", "disadvantageous"], 2, "**widespread destruction** = sự tàn phá trên diện rộng (**C**)."),
      mk(4, 5, ["displayed", "replaced", "misplaced", "displaced"], 3, "**displaced** = khiến hàng nghìn người phải rời bỏ nhà cửa / mất chỗ ở (**D**)."),
      mk(4, 6, ["on", "off", "in", "at"], 0, "Cụm **have an effect on something** = có tác động lên cái gì (**A**)."),
    ],
  },
  {
    id: "clz-test-3",
    skill: "cloze",
    label: "Đề 3",
    title: "Đục lỗ — Đề 3 (Passage 5 & 6)",
    description: "12 câu điền từ vào đoạn văn về Lễ hội Bánh mì Việt Nam và du lịch Cuba.",
    durationMinutes: 20,
    passageTitle: "Passage 5 (Vietnamese Banh Mi Festival) & Passage 6 (Cuba)",
    passage: `【PASSAGE 5】
HCM City (1) ___________ its first ever Vietnamese Banh Mi Festival yesterday at District 1’s Youth Cultural House, in order to promote the traditional dish to locals and tourists. The first of its kind in Việt Nam, the event features 120 stalls from leading bakeries, restaurants, and food suppliers from around the country, as well as (2) ___________ businesses. It is expected to attract around 50,000 people to enjoy the famous dish and learn about its history. Visitors can browse and enjoy a variety of Vietnamese bánh mì with many types of (3) ____________, including vegetarian, as well as other baked goods and sweets.

In addition to food-related activities, there are also musical performances, a conference on the history and invention of bánh mì, and an award ceremony to (4) ____________ top, long-standing bakery brands that have been established for more than 50 years in Việt Nam, as well as other exhibition events. Through this programme, young people can start a business to make new and more (5) ___________ types of bread. Over the years, Vietnamese bánh mì has been (6) ___________ popularity among international visitors as one of Việt Nam’s signature dishes and was even recognized in the Oxford English Dictionary in 2011.

【PASSAGE 6】
Here is a wonderful opportunity at a bargain cost to visit the truly remarkable island of Cuba. We have (1) __________ rooms at some of the finest hotels for periods of 7 and 14 nights. You may divide your time between relaxing and exploring this beautiful country by taking advantage of our (2) __________ excursion programme.

The division of such a small country is amazing and, as it is set in the warm waters of Caribbean, it is reputed to (3) ________ one of the most pleasant climates in the world. Cuba, being so small, is not only an ideal country to tour, but it's also a place where visitors can relax and unwind in exotic surroundings. Not only has nature enhanced Cuba with magnificent coast and some fine sandy beaches, but there are also extensive (4) __________ near them. (5) __________ beaches are close to important sites such as international parks with their huge wildlife, flora and fauna.

Because the south of the island is blessed with being the driest region in the country most hotels are situated here. Rain is however unusual (6) __________ the north from December to July.`,
    questions: [
      mk(5, 1, ["is launching", "has launched", "launched", "was launching"], 2, "Có trạng từ **yesterday** → thì quá khứ đơn **launched** (**C**)."),
      mk(5, 2, ["abroad", "aboard", "foreign", "capital"], 2, "**foreign businesses** = các doanh nghiệp nước ngoài (tính từ đứng trước danh từ) (**C**)."),
      mk(5, 3, ["fillings", "belongings", "branding", "packaging"], 0, "**fillings** = nhân bánh mì (gồm cả nhân chay) (**A**)."),
      mk(5, 4, ["purchase", "honor", "invent", "pursue"], 1, "**honor** = vinh danh các thương hiệu bánh mì lâu đời (**B**)."),
      mk(5, 5, ["alternative", "familiar", "similar", "diverse"], 3, "**diverse** = đa dạng (các loại bánh mì mới và phong phú hơn) (**D**)."),
      mk(5, 6, ["enabling", "enriching", "acquiring", "gaining"], 3, "Cụm **gain popularity** = ngày càng trở nên nổi tiếng / phổ biến (**D**)."),
      mk(6, 1, ["registered", "retained", "reserved", "required"], 2, "**reserve rooms** = đặt giữ phòng khách sạn trước (**C**)."),
      mk(6, 2, ["worthless", "moderate", "extensive", "selfish"], 2, "**extensive excursion programme** = chương trình tham quan phong phú, rộng khắp (**C**)."),
      mk(6, 3, ["get", "enjoy", "bear", "take"], 1, "**enjoy a pleasant climate** = tận hưởng / có được khí hậu dễ chịu (**B**)."),
      mk(6, 4, ["facilities", "activities", "pursuits", "sports"], 0, "**extensive facilities** = cơ sở vật chất, tiện nghi phong phú gần bãi biển (**A**)."),
      mk(6, 5, ["Most of", "None of", "Most", "A few"], 2, "**Most + danh từ số nhiều** (*beaches*, không có *the*) = hầu hết các bãi biển (**C**)."),
      mk(6, 6, ["in", "with", "by", "at"], 0, "**in the north** = ở phía bắc (dùng giới từ *in* với phương hướng) (**A**)."),
    ],
  },
  {
    id: "clz-test-4",
    skill: "cloze",
    label: "Đề 4",
    title: "Đục lỗ — Đề 4 (Passage 7 & 8)",
    description: "12 câu điền từ vào đoạn văn về ô nhiễm không khí và nhà văn Jack London.",
    durationMinutes: 20,
    passageTitle: "Passage 7 (Air Pollutant Emission) & Passage 8 (Jack London)",
    passage: `【PASSAGE 7】
Air pollutant emission factors are reported as representative values that help relate the quantity of a pollutant released into the ambient air to an activity associated with that release. These factors are usually expressed as the weight of (1) __________ divided by a unit of weight, volume, distance, or duration of the activity emitting the pollutant. Such factors allow scientists and environmental agencies to estimate emissions from various sources of air pollution more effectively. In most cases, these factors are simply averages of all (2) __________ data of acceptable quality, and are generally assumed to be representative of long-term averages rather than short-term fluctuations.

There are twelve compounds included in the list of persistent organic pollutants. (3) __________ them, dioxins and furans are particularly dangerous. These compounds are unintentionally created during the combustion of organic materials, such as when plastics are burned in open environments. In addition to their toxicity, dioxins and furans are (4) __________ as endocrine disruptors and are known to cause genetic mutations in humans.

To support environmental monitoring and policy-making, the United States Environmental Protection Agency (5) __________ a comprehensive compilation of air pollutant emission factors for a wide range of industrial sources. Likewise, countries such as the United Kingdom, Australia, Canada, and several members of the European Union have developed and released similar compilations. These shared resources (6) __________ a critical role in global efforts to monitor, regulate, and ultimately reduce air pollution.

【PASSAGE 8】
Jack London (1876 – 1916) is an American writer whose work combined powerful realism and humanitarian sentiment. He was born in San Francisco. After finishing grammar school, Jack London (1) _________ at various jobs and in 1897 and 1898 he (2) _________ involved in the Alaska Gold Rush. Upon his return to the San Francisco area, he began to write about his experiences. A collection of his short stories, The Son of the Wolf, was printed in 1900. Jack’s colourful life, during which he wrote more than 50 books and which included (3) _________ well known successes as an author, ended in his suicide at the age of 40.

Many of his stories including his masterpiece The Call of the Wild deal with the reversion of a civilized creature to the primitive state. Jack London’s (4) _________ – brutal, vivid and exciting – made him enormously popular outside the United States; His works were (5) _________ into many languages. Jack’s important works include People of the Abyss about the poor in London; the Sea Wolf, a novel based on the author’s experiences on a seal hunting ship, John Barleycorn, an autobiographical novel about Jack’s struggle (6) _________ alcoholism.`,
    questions: [
      mk(7, 1, ["summary", "structure", "disaster", "pollutant"], 3, "**weight of pollutant** = khối lượng chất gây ô nhiễm (**D**)."),
      mk(7, 2, ["medicinal", "international", "available", "grammatical"], 2, "**available data** = dữ liệu có sẵn (**C**)."),
      mk(7, 3, ["Between", "Among", "Throughout", "Across"], 1, "**Among them** = trong số đó (dùng *among* cho từ 3 đối tượng trở lên: *twelve compounds*) (**B**)."),
      mk(7, 4, ["classified", "clarified", "terrified", "qualified"], 0, "**be classified as** = được phân loại là (**A**)."),
      mk(7, 5, ["had published", "are publishing", "has been published", "has published"], 3, "Chủ động, câu sau dùng *have developed and released* → thì hiện tại hoàn thành **has published** (**D**)."),
      mk(7, 6, ["play", "make", "consume", "display"], 0, "Cụm cố định **play a critical role in** = đóng vai trò then chốt (**A**)."),
      mk(8, 1, ["was working", "worked", "had worked", "has been working"], 1, "Kể chuỗi sự kiện quá khứ → quá khứ đơn **worked** (**B**)."),
      mk(8, 2, ["stayed", "got", "took", "had"], 1, "Cụm **get involved in** = tham gia / dấn thân vào → quá khứ **got** (**B**)."),
      mk(8, 3, ["massively", "heavily", "partially", "traditionally"], 0, "**massively well known** = nổi tiếng rộng khắp / vô cùng nổi tiếng (**A**)."),
      mk(8, 4, ["pattern", "style", "material", "shape"], 1, "**style** = phong cách viết văn (mạnh mẽ, sống động và lôi cuốn) (**B**)."),
      mk(8, 5, ["interpreted", "transcribed", "transformed", "translated"], 3, "**be translated into many languages** = được dịch sang nhiều ngôn ngữ (**D**)."),
      mk(8, 6, ["from", "over", "to", "against"], 3, "**struggle against something** = cuộc đấu tranh chống lại cái gì (chứng nghiện rượu) (**D**)."),
    ],
  },
  {
    id: "clz-test-5",
    skill: "cloze",
    label: "Đề 5",
    title: "Đục lỗ — Đề 5 (Passage 9 & 10)",
    description: "12 câu điền từ vào đoạn văn về chuyến đi Rome và Ngày Nước Thế giới 2023.",
    durationMinutes: 20,
    passageTitle: "Passage 9 (Trip to Rome) & Passage 10 (World Water Day 2023)",
    passage: `【PASSAGE 9】
Dear BigDaddy,
You wouldn't believe the (1) _________ trip I had to Rome! I had the chance to visit the Colosseum, an ancient amphitheater where gladiators used to fight in front of large crowds. I was truly amazed (2) _________ how well-preserved the structure is, especially considering how old it is. It’s astonishing that such a monumental site has survived for centuries, despite all the natural disasters and wars that have occurred. Every year, millions of tourists travel from around the world to visit the Colosseum, and after (3) _________ it myself, I can completely understand the appeal. The sheer scale of the Colosseum and its historical significance made me feel like I was stepping back in time.

In addition to the Colosseum, I also explored the Roman Forum, which was once at the (4) _________ of the Roman Empire. Walking through the ancient ruins, I couldn’t help but imagine what life must have been like for the people who lived there thousands of years ago. It felt like I was walking in the (5) _________ of emperors, philosophers, and soldiers, each leaving their mark on this fascinating place. The Roman Forum is filled with so (6) __________ history and culture, and it was an unforgettable experience.

I took so many photos of these magnificent sites, and I can’t wait to show them to you when I get back. I’m sure you’ll love hearing more about my adventure, and I’ll have lots of stories to share!
See you soon,
Emily

【PASSAGE 10】
“Accelerate Change” is the theme of the World Water Day 2023, which was celebrated on March 22, aiming to encourage people to make a difference by changing the way they use, consume and manage water. World Water Day’s main target is to direct people around the world to save and protect water resources, (1) _________ people’s awareness of the value of water in people's daily lives as well as protecting water resources and the precious habitat of (2) _________ species of living things living together on the Earth.

Every year, the UN selects a specific theme for the World Water Day to (3) _________ different aspects of water. This international event looks to draw attention from people around the world to the importance of water resources, especially freshwater, and help enhance the sustainable (4) _________ of these valuable resources. In response to the World Water Day, each year, countries will take specific actions.

In Việt Nam, along with spreading the message of the day through banners and posters, many conferences and seminars have been held in the process of water use and management. (5) _________ campaigns on the national scale have also been built and implemented. Economically-used and well-managed water resources will become a lever for a green economy, helping restore the climate and contributing (6) _________ an inclusive sustainable world.`,
    questions: [
      mk(9, 1, ["incredible", "inconsistent", "insensitive", "indifferent"], 0, "**incredible trip** = chuyến đi tuyệt vời không thể tin được (**A**)."),
      mk(9, 2, ["at", "by", "with", "in"], 0, "**amazed at** = kinh ngạc trước điều gì (**A**)."),
      mk(9, 3, ["experiencing", "preventing", "surviving", "protecting"], 0, "Sau khi tự mình **trải nghiệm** (*experiencing* — **A**) nơi đó."),
      mk(9, 4, ["heart", "core", "base", "center"], 0, "Cụm **at the heart of** = tại trung tâm / trái tim của Đế chế La Mã (**A**)."),
      mk(9, 5, ["footprint", "footstep", "footloose", "footpath"], 1, "Cụm **walk in the footsteps of** (dạng số ít theo đề gốc: **footstep**) = bước theo dấu chân lịch sử của các hoàng đế, triết gia (**B**)."),
      mk(9, 6, ["many", "few", "much", "little"], 2, "**so much + danh từ không đếm được** (*history and culture*) = rất nhiều (**C**)."),
      mk(10, 1, ["grow", "rise", "lead", "raise"], 3, "Cụm cố định **raise awareness** = nâng cao nhận thức (**D**)."),
      mk(10, 2, ["many", "much", "a few", "a little"], 0, "**many + danh từ đếm được số nhiều** (*species*) = nhiều loài sinh vật (**A**)."),
      mk(10, 3, ["revise", "reflect", "require", "request"], 1, "**reflect different aspects** = phản ánh các khía cạnh khác nhau của nước (**B**)."),
      mk(10, 4, ["prospect", "function", "success", "management"], 3, "**sustainable management** = sự quản lý bền vững nguồn tài nguyên nước (**D**)."),
      mk(10, 5, ["Water-saving", "Water-savings", "Saving-water", "Safety-watering"], 0, "Tính từ ghép đúng: **Water-saving campaigns** = các chiến dịch tiết kiệm nước (**A**)."),
      mk(10, 6, ["in", "towards", "up", "with"], 1, "**contribute towards** = đóng góp hướng tới (một thế giới bền vững) (**B**)."),
    ],
  },
];
