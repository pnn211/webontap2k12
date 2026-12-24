import type { QuestionItem } from "@/types";
import type { SkillTestSet } from "./engPronunciation";

const mkTF = (
  passageNum: number,
  qNum: number,
  prompt: string,
  correctIsTrue: boolean,
  solution: string
): QuestionItem => ({
  id: `rd-${passageNum}-${qNum}`,
  subject: "anh",
  category: "reading",
  difficulty: passageNum <= 3 ? "easy" : passageNum <= 7 ? "medium" : "hard",
  qtype: "mcq",
  prompt: `[True / False] ${prompt}`,
  options: ["True", "False"],
  correctIndex: correctIsTrue ? 0 : 1,
  solution,
  sourceLabel: `Reading · Passage ${passageNum} · Câu ${qNum}`,
});

const mkMcq = (
  passageNum: number,
  qNum: number,
  prompt: string,
  options: [string, string, string, string],
  correctIndex: number,
  solution: string
): QuestionItem => ({
  id: `rd-${passageNum}-${qNum}`,
  subject: "anh",
  category: "reading",
  difficulty: passageNum <= 3 ? "easy" : passageNum <= 7 ? "medium" : "hard",
  qtype: "mcq",
  prompt,
  options,
  correctIndex,
  solution,
  sourceLabel: `Reading · Passage ${passageNum} · Câu ${qNum}`,
});

export const READING_TESTS: SkillTestSet[] = [
  {
    id: "rd-test-1",
    skill: "reading",
    label: "Đề 1",
    title: "Reading — Passage 1: The Charm of Ha Noi",
    description: "6 câu đọc hiểu (4 True/False + 2 trắc nghiệm) về văn hóa, con người và ẩm thực Hà Nội.",
    durationMinutes: 15,
    passageTitle: "The Charm of Ha Noi: Culture, People, and Food",
    passage: `Ha Noi, the capital city of Viet Nam, captivates visitors not only with its ancient architecture and scenic beauty but also with the charm of its people and rich culinary traditions. Beyond the well-known landmarks like Hoan Kiem Lake or the Old Quarter, what truly makes Ha Noi special is the character of its residents. The people here are widely regarded as friendly, warm-hearted, and deeply respectful of their cultural heritage. Family and social connections are incredibly important, and meals often become meaningful occasions where stories are shared, and bonds are strengthened.

In Ha Noi, food is more than just nourishment—it’s a way of life. Street food plays a central role in the everyday routine of many locals. From early morning until late at night, bustling food stalls and traditional markets serve dishes that are both tasty and affordable. Among the city’s best-loved foods is pho, a flavorful noodle soup typically made with beef or chicken, fresh herbs, and a splash of lime. Bun cha, another favorite, features grilled pork served with rice noodles, dipping sauce, and fresh herbs.

One cannot mention Ha Noi without talking about its famous egg coffee. This unique drink, with its smooth layer of whipped egg yolk and sweetened coffee, surprises many first-time visitors. Whether it’s grabbing a quick bite on the sidewalk or enjoying coffee with friends, the food scene in Ha Noi offers a true glimpse into the city’s vibrant and diverse culture.`,
    questions: [
      mkTF(1, 1, "Ha Noi is famous for both its scenery and its people.", true, "Đoạn 1: *captivates visitors not only with its ancient architecture and scenic beauty but also with the charm of its people* → **True**."),
      mkTF(1, 2, "People in Ha Noi prefer eating alone to eating with others.", false, "Đoạn 1: *meals often become meaningful occasions where stories are shared, and bonds are strengthened* (bữa ăn là dịp gắn kết, trò chuyện cùng nhau) → **False**."),
      mkTF(1, 3, "Street food is an important part of life in Ha Noi.", true, "Đoạn 2: *Street food plays a central role in the everyday routine of many locals* → **True**."),
      mkTF(1, 4, "Egg coffee in Ha Noi is made with milk and chocolate.", false, "Đoạn 3: cà phê trứng làm từ *whipped egg yolk and sweetened coffee* (lòng đỏ trứng đánh bông và cà phê ngọt), không phải sữa và sô-cô-la → **False**."),
      mkMcq(1, 5, "According to the passage, locals in Ha Noi often __________.", ["avoid traditional markets", "gather to cook in restaurants", "enjoy spending time eating and talking together", "eat only at home with family"], 2, "Đoạn 1 & 3 nhấn mạnh người dân thích **dành thời gian ăn uống và trò chuyện cùng nhau** (**C**)."),
      mkMcq(1, 6, "All of the following statements are true EXCEPT __________.", ["Pho is a noodle soup that can be found all over Ha Noi", "Bun cha includes grilled pork, noodles, and herbs", "Street food in Ha Noi is often expensive and difficult to find", "Ha Noi’s food culture shows the diversity of the city"], 2, "Bài viết nói ẩm thực đường phố Hà Nội **ngon và giá phải chăng** (*tasty and affordable*), không hề đắt đỏ hay khó tìm → **C**."),
    ],
  },
  {
    id: "rd-test-2",
    skill: "reading",
    label: "Đề 2",
    title: "Reading — Passage 2: TikTok",
    description: "6 câu đọc hiểu (4 True/False + 2 trắc nghiệm) về lịch sử và sự phổ biến của TikTok.",
    durationMinutes: 15,
    passageTitle: "The Rise of TikTok",
    passage: `TikTok is a video-sharing app that has become incredibly popular among young people around the world. But what is TikTok, and where did it come from? TikTok was launched in China in 2016 under the name Douyin. It was created by the Chinese tech company ByteDance, which saw an opportunity to capitalize on the growing popularity of short form video content. The app quickly became a hit in China, and ByteDance decided to launch globally under the name TikTok in 2018.

TikTok allows users to create short videos, usually between 15 and 60 seconds long, that can be set to music or other audio. Users can add effects, filters, and other creative elements to their videos to make them more engaging. The app also features a "For You" page that curates content based on each user's viewing history and preferences, making it easy to discover new and interesting content.

So why is TikTok so popular? There are several reasons. For one, it provides a fun and easy way to create and share content. The app is designed to be user-friendly, and its features make it easy to create professional-looking videos without a lot of technical skill. Additionally, TikTok is a platform that encourages creativity and self expression, allowing users to showcase their talents and connect with others who share their interests.`,
    questions: [
      mkTF(2, 1, "TikTok was originally launched under the name TikTok in China in 2016.", false, "Đoạn 1: *launched in China in 2016 under the name Douyin* (tên ban đầu là Douyin, đến 2018 mới ra mắt toàn cầu dưới tên TikTok) → **False**."),
      mkTF(2, 2, "Videos uploaded to TikTok are never more than sixty seconds in length.", false, "Đoạn 2: *usually between 15 and 60 seconds long* (thường từ 15–60 giây, không nói tuyệt đối *never more than*) → **False**."),
      mkTF(2, 3, "The \"For You\" page on TikTok curates content based on random selection.", false, "Đoạn 2: trang For You chọn lọc nội dung *based on each user's viewing history and preferences* (dựa trên lịch sử xem và sở thích), không ngẫu nhiên → **False**."),
      mkTF(2, 4, "TikTok motivates users to have a connection with others who have the same interests.", true, "Đoạn 3: *allowing users to showcase their talents and connect with others who share their interests* → **True**."),
      mkMcq(2, 5, "Which feature on TikTok allows users to add creative elements to their videos?", ["Messaging", "Filters and effects", "Comments", "Live streaming"], 1, "Đoạn 2: *Users can add effects, filters, and other creative elements to their videos* → **B**."),
      mkMcq(2, 6, "What is the passage mainly about?", ["The technical specifications and algorithms used by TikTok.", "The history and reasons behind TikTok's global popularity.", "The business strategies of ByteDance in various markets.", "The differences between Douyin and TikTok."], 1, "Cả bài nói về **lịch sử ra đời và lý do TikTok nổi tiếng toàn cầu** → **B**."),
    ],
  },
  {
    id: "rd-test-3",
    skill: "reading",
    label: "Đề 3",
    title: "Reading — Passage 3: Vietnam's Natural Landmarks",
    description: "6 câu đọc hiểu về hang Sơn Đoòng, đảo Côn Đảo và đỉnh Fansipan.",
    durationMinutes: 15,
    passageTitle: "Vietnam's Extraordinary Natural Landmarks",
    passage: `Located in Quảng Bình Province, Sơn Đoòng Cave is one of Vietnam's most extraordinary natural landmarks. Though it was first found in 1991, it wasn't until 2013 that it became open for tourism. Famous for its enormous size and spectacular scenery, the cave contains unique rock formations, a rich jungle inside, and underground rivers that snake through the interior. As the largest cave in the world, it promises an unforgettable journey, but only those on guided tours are allowed to enter.

Meanwhile, Côn Đảo Island, situated in Bà Rịa–Vũng Tàu Province, is a paradise for those interested in nature, history, and culture. With its white sandy shores, transparent waters, and colorful coral reefs, it is also a place of remembrance due to its role as a former prison site during wartime. The island includes a national park home to hundreds of plant and animal species, making it both ecologically and historically important.

To the north lies Fansipan Mountain, the tallest peak in Indochina, reaching 3,143 meters above sea level. Found within the Hoàng Liên Sơn range, it is known as the “Roof of Indochina.” Adventure seekers are drawn here for its incredible scenery and the physical challenge of climbing it, whether by foot or via cable car.`,
    questions: [
      mkTF(3, 1, "Sơn Đoòng Cave was discovered years ago, but tourism access only started recently.", true, "Đoạn 1: phát hiện năm 1991 nhưng mãi đến 2013 mới mở cửa du lịch → **True**."),
      mkTF(3, 2, "Visitors are allowed to explore Sơn Đoòng on their own without guides.", false, "Đoạn 1: *only those on guided tours are allowed to enter* (chỉ được vào theo tour có hướng dẫn viên) → **False**."),
      mkTF(3, 3, "Côn Đảo Island’s main attraction is its biodiversity rather than its past.", false, "Đoạn 2: Côn Đảo quan trọng về **cả sinh thái lẫn lịch sử** (*both ecologically and historically important*), không chỉ riêng đa dạng sinh học → **False**."),
      mkTF(3, 4, "Fansipan Mountain is accessible to both hikers and casual tourists.", true, "Đoạn 3: du khách có thể lên đỉnh *whether by foot or via cable car* (đi bộ leo núi hoặc đi cáp treo) → **True**."),
      mkMcq(3, 5, "What makes Côn Đảo Island unique to visitors?", ["It has snow-covered mountains", "It was a former royal residence", "It is a desert island", "It combines natural beauty with historical value"], 3, "Đoạn 2: kết hợp giữa **vẻ đẹp thiên nhiên** (biển, san hô, rừng quốc gia) và **giá trị lịch sử** (di tích nhà tù) → **D**."),
      mkMcq(3, 6, "According to the text, all of the following are true about Sơn Đoòng Cave EXCEPT:", ["It contains underground rivers and a jungle inside.", "It was discovered and opened to the public in the same year.", "Guided tours are required to access the cave.", "It is considered the largest cave in the world."], 1, "Sơn Đoòng được phát hiện năm **1991** và mở cửa năm **2013** (không cùng năm) → **B**."),
    ],
  },
  {
    id: "rd-test-4",
    skill: "reading",
    label: "Đề 4",
    title: "Reading — Passage 4: The War Remnants Museum & Independence Palace",
    description: "6 câu đọc hiểu về Bảo tàng Chứng tích Chiến tranh và Dinh Độc Lập.",
    durationMinutes: 15,
    passageTitle: "The War Remnants Museum & The Independence Palace",
    passage: `The War Remnants Museum, established in 1975, displays over 20,000 documents, artifacts, historical facts, and images depicting the hardships and crimes of the Resistance War against America. Its distinctive exhibits include the famous “Napalm Girl” photo and stories of the devastating war. Visitors will find the galleries with newspaper clippings, personal stories and war machinery like tanks, helicopters, etc. Outside, a reconstructed “Tiger Cage” showcases the brutal conditions of Con Dao Prison.
Address: 28 Vo Van Tan Street, Vo Thi Sau ward, District 3 | Opening hours: 7:30–17:30
Tickets: Adults: 40,000 VNĐ/person | Children under 6 years old: Free admission

The Independence Palace is a historic site symbolising Vietnam’s reunification, featuring well-preserved interior rooms, information boards, and photos that reflect a former period in history. Visitors can explore everything from the president’s private chambers and basement bunker to the rooftop and stunning surrounding gardens. Today, it remains a popular attraction in Hồ Chí Minh City and is still used for government meetings and receptions.
Address: 135 Nam Ky Khoi Nghia street, Bến Thành Ward, District 1
Opening hours: 8:00 – 15:30
Ticket: Adult: 65,000 VNĐ/person | Children: 15,000 VNĐ/person | Students: 45,000 VNĐ/person (student ID required)`,
    questions: [
      mkTF(4, 1, "Established in 1975, the War Remnants Museum displays documents, artifacts, and photos of the war’s hardships.", true, "Đoạn 1: *established in 1975, displays over 20,000 documents, artifacts, historical facts, and images depicting the hardships...* → **True**."),
      mkTF(4, 2, "Inside the War Remnants Museum, a rebuilt “Tiger Cage” displays the harsh conditions of Con Dao Prison.", false, "Đoạn 1: ***Outside***, *a reconstructed “Tiger Cage” showcases the brutal conditions of Con Dao Prison* (nằm ở **bên ngoài**, không phải *inside*) → **False**."),
      mkTF(4, 3, "Visitors can visit the War Remnants Museum and the Independence Palace at 4 p.m.", false, "Dinh Độc Lập chỉ mở cửa **8:00 – 15:30**, nên lúc 16:00 (4 p.m.) không thể tham quan cả hai → **False**."),
      mkTF(4, 4, "When visiting the Independence Palace, children of all ages can enter without paying any fee.", false, "Vé trẻ em vào Dinh Độc Lập là **15,000 VNĐ/person**, không phải miễn phí → **False**."),
      mkMcq(4, 5, "Beside being a popular destination in Hồ Chí Minh city, the Independence Palace __________.", ["stores more than 20,000 historical facts", "consists of galleries with newspaper clippings, personal stories and war machinery", "offers the entrance fee for adults which is 40,000 VNĐ", "is used for hosting government meetings and receptions"], 3, "Đoạn 2: *and is still used for government meetings and receptions* → **D**."),
      mkMcq(4, 6, "All of the following statements are mentioned in the brochure EXCEPT __________.", ["The Independence Palace allows visitors to see the private chambers, bunker, rooftop and scenic garden.", "The most significant moment in the palace’s history took place on April 30th, 1975.", "Both historic sites are located in the central districts of Hồ Chí Minh city.", "The “Napalm Girl” photo and stories about the destructive war are among the distinctive displays in the palace."], 1, "Ngày **April 30th, 1975** không hề được nhắc tới trong đoạn giới thiệu → **B**."),
    ],
  },
  {
    id: "rd-test-5",
    skill: "reading",
    label: "Đề 5",
    title: "Reading — Passage 5: Having Pen Pals",
    description: "6 câu đọc hiểu về trải nghiệm kết bạn qua thư với một bạn người Úc.",
    durationMinutes: 15,
    passageTitle: "Having Pen Pals",
    passage: `Having pen pals is truly a wonderful experience. In my opinion, friendship is one of the most meaningful relationships in our lives because it allows us to connect with others, share our thoughts, and learn from different perspectives. Many of my friends have pen pals from various countries, and they keep in touch by writing letters or sending emails regularly. One day, a friend of mine excitedly picked up a letter from the school mailbox and told me countless fascinating stories about her pen pal. Listening to her talk with so much enthusiasm made me feel thrilled, and I immediately wished to have a pen pal of my own.

Determined to find one, I went online and started chatting in a forum for international students. Fortunately, I got the chance to meet a kind and friendly Australian girl named Jenny. She and I are the same age, and we discovered that we have a lot in common, from hobbies to future aspirations.

At first, my English skills were not very strong, so I sometimes struggled to express myself clearly. However, despite this language barrier, we managed to communicate effectively and understand each other quite well. Over time, my English improved significantly thanks to our frequent conversations. Jenny has never visited Vietnam before, but she has heard a lot about my country and has a very positive impression of both our people and culture. When she eventually gets the chance to visit Vietnam, I plan to take her to many famous tourist attractions, especially our stunning World Heritage Sites, such as Ha Long Bay, Hoi An Ancient Town, and My Son Sanctuary.

Through our exchange of letters, she also shares interesting details about Australia, giving me valuable insights into her country’s history, traditions, and way of life. Thanks to Jenny, I have been able to expand my knowledge about Australia beyond what I learn in books or on the internet.

I truly hope that one day I will have the opportunity to become an exchange student in Australia. If that happens, Jenny and I will finally be able to meet in person, strengthening our friendship even further. Until then, I look forward to continuing our correspondence and learning more about each other’s cultures.`,
    questions: [
      mkTF(5, 1, "The writer found a pen pal after chatting in an online student forum.", true, "Đoạn 2: *I went online and started chatting in a forum for international students. Fortunately, I got the chance to meet... Jenny* → **True**."),
      mkTF(5, 2, "Jenny has visited Vietnam before and loved the experience.", false, "Đoạn 3: *Jenny has never visited Vietnam before* → **False**."),
      mkTF(5, 3, "The writer's English improved through frequent conversations with Jenny.", true, "Đoạn 3: *Over time, my English improved significantly thanks to our frequent conversations* → **True**."),
      mkTF(5, 4, "The writer plans to meet Jenny in Australia during a future exchange.", true, "Đoạn 5: *I truly hope that one day I will have the opportunity to become an exchange student in Australia. If that happens, Jenny and I will finally be able to meet in person* → **True**."),
      mkMcq(5, 5, "Why did the writer struggle in the early conversations with Jenny?", ["Jenny talked at a very fast pace.", "The writer found English hard to use.", "They did not share common hobbies.", "The time zones made it difficult."], 1, "Đoạn 3: *At first, my English skills were not very strong, so I sometimes struggled to express myself clearly* → **B**."),
      mkMcq(5, 6, "Which of the following is NOT mentioned as a benefit of having a pen pal?", ["Learning about different cultures.", "Improving language skills.", "Making lifelong friendships.", "Traveling to meet in person."], 3, "Việc **đi du lịch để gặp mặt trực tiếp** (*traveling to meet in person*) chỉ là mong ước trong tương lai, không được nêu như lợi ích chung đã đạt được → **D**."),
    ],
  },
  {
    id: "rd-test-6",
    skill: "reading",
    label: "Đề 6",
    title: "Reading — Passage 6: Skill-Building Workshops",
    description: "6 câu đọc hiểu thông báo các lớp workshop kỹ năng cho người mới bắt đầu.",
    durationMinutes: 15,
    passageTitle: "Unlock Your Potential: Skill-Building Workshops for Aspiring Learners",
    passage: `Are you intrigued by coding but unsure where to begin? Have you always wished to acquire a new language? Join our engaging workshops designed for beginners and unlock a world of exciting opportunities!

What We Provide:
• Practical, hands-on workshops conducted by seasoned instructors
• Intimate class sizes ensuring tailored guidance and support
• A dynamic, encouraging environment that fosters growth and creativity

Choose Your Path:
• Introduction to Web Development: Master the fundamentals of HTML, CSS, and essential web design principles.
• Spanish for Beginners: Develop foundational conversational skills and everyday vocabulary for effective communication.
• Creative Writing Workshop: Unlock your creative potential and cultivate your unique writing voice through storytelling techniques.

Workshop Information:
• Dates: August 7th - August 28th, 2023 (Mondays & Wednesdays)
• Time: 6:00 PM - 8:00 PM
• Location: City Library - Community Learning Center
• Cost: $120 per workshop (Includes all materials)

Registration and Inquiries:
• Sign up online at: www.unlockyourpotential.com
• For questions, email: info@unlockyourpotential.com or call: 555-555-1212`,
    questions: [
      mkTF(6, 1, "The workshops are intended for individuals who are starters in these skills.", true, "Đoạn đầu: *workshops designed for beginners* (dành cho người mới bắt đầu) → **True**."),
      mkTF(6, 2, "The workshops will take place in the morning.", false, "Thông tin lịch học: **6:00 PM - 8:00 PM** (buổi tối, không phải buổi sáng) → **False**."),
      mkTF(6, 3, "Participants will have the opportunity to practice their skills during the workshops.", true, "Mục *What We Provide*: *Practical, hands-on workshops* (thực hành trực tiếp) → **True**."),
      mkTF(6, 4, "Individuals are permitted to enroll in multiple workshops.", true, "Mục *Cost*: **$120 per workshop** — ngụ ý học viên có thể đăng ký từng khóa/nhiều khóa tùy chọn → **True**."),
      mkMcq(6, 5, "According to the brochure, the workshops will ______.", ["be conducted by university professors", "span several weeks", "offer college credit upon completion", "be hosted online via video conferencing"], 1, "Thời gian từ **August 7th - August 28th** → kéo dài khoảng 3 tuần (*span several weeks*) → **B**."),
      mkMcq(6, 6, "All of the following details are provided in the brochure EXCEPT ______.", ["Registration can be completed on the website.", "A variety of workshops are available.", "Participants are required to bring their own laptops.", "Workshops are small for personalized attention."], 2, "Tờ rơi ghi *Includes all materials*, **không yêu cầu học viên tự mang laptop** → **C**."),
    ],
  },
  {
    id: "rd-test-7",
    skill: "reading",
    label: "Đề 7",
    title: "Reading — Passage 7: Reduce, Reuse, and Recycle",
    description: "6 câu đọc hiểu về bảo vệ môi trường bằng cách giảm thiểu, tái sử dụng và tái chế.",
    durationMinutes: 15,
    passageTitle: "Protecting the Earth: Reduce, Reuse, and Recycle",
    passage: `You might hear a lot about nature. But do you truly care about it? Do you contribute to protecting the Earth? Keeping the planet clean isn't just one person's job. People everywhere need to pitch in and realize that this is our shared home. If we spread awareness about the importance of reducing, reusing, and recycling, the fate of our planet could improve.

Reducing the waste you produce is the most effective way to help the environment. Did you turn off the water while brushing your teeth this morning? You should! Did you walk or use public transportation to get to school?

Reusing is another way to be eco-friendly. Try to find ways to reuse items! Bring cloth bags when you go shopping instead of using newspaper or plastic bags. You can use cloth bags repeatedly. It's important to save trees! Shoeboxes and margarine containers can be repurposed to store things or for fun art projects. Let your imagination guide you!

Recycling is a possibility both at home and school. Numerous communities offer recycling facilities where items like newspapers, batteries, and different types of glass and plastics can be deposited. These materials undergo a transformation process to create new products.`,
    questions: [
      mkTF(7, 1, "Cleaning the planet is a collective responsibility for anyone on the earth.", true, "Đoạn 1: *Keeping the planet clean isn't just one person's job. People everywhere need to pitch in* → **True**."),
      mkTF(7, 2, "Reduction in the amount of waste you produce is the best way to help the environment.", true, "Đoạn 2: *Reducing the waste you produce is the most effective way to help the environment* → **True**."),
      mkTF(7, 3, "Taking home newspaper or plastic bags is better than using cloth sacks again many times.", false, "Đoạn 3: nên mang **túi vải** (*cloth bags*) thay vì túi giấy báo hay túi ni-lông → **False**."),
      mkTF(7, 4, "There are only a few communities where newspapers, batteries, glass and plastics are made into new products.", false, "Đoạn 4: ***Numerous*** *communities offer recycling facilities* (rất nhiều cộng đồng, không phải *only a few*) → **False**."),
      mkMcq(7, 5, "The word \"repurposed\" in the passage is closest in meaning to _______________.", ["discarded", "destroyed", "reused", "transitioned"], 2, "**repurposed** = dùng lại cho mục đích khác → gần nghĩa nhất với **reused** (**C**)."),
      mkMcq(7, 6, "Which of the following might be the best title of the passage?", ["The History of Environmental Protection", "The Effects of Pollution on Earth", "Why We Should Stop Using Plastic Completely", "Practical Strategies for Waste Management"], 3, "Bài viết đưa ra các cách thực tiễn để quản lý rác thải (Reduce, Reuse, Recycle) → **D**."),
    ],
  },
  {
    id: "rd-test-8",
    skill: "reading",
    label: "Đề 8",
    title: "Reading — Passage 8: Earth Day",
    description: "6 câu đọc hiểu về nguồn gốc và các hoạt động hưởng ứng Ngày Trái Đất.",
    durationMinutes: 15,
    passageTitle: "Celebrating Earth Day",
    passage: `We celebrated Earth Day in my city last week. The idea of this special day began in the 1960s when life was very different. Few people talked or even thought about the environment. Most people had no idea how dirty our air and water were. This attitude bothered Gaylord Nelson, who was a senator in the US government, and he had an idea. If people around the world knew that the planet was in danger, they might work harder to save it, so he just needed to get their attention. The first Earth Day was just in the United States, but it led to events every year all around the world on April 22 or the nearest weekend, depending on where you are.

In my town, last Saturday afternoon lots of people rode their bikes from the park, around the town together and back to the park, taking as much time as they possibly could, so that the cars had to wait. Then we talked to all the drivers in cars which just had one person in them, to explain how wasteful that is and how much pollution it causes. The idea was to make people think about how much they use their cars. In other places, people collected plastic bags for a week and then made a pile of them in the town square. You can do anything as long as it makes people of all ages come together for a few hours and talk about the environment. Last year we had a big music event for young people. Some people said it was a waste of time, but there was information for people to read and announcements between the bands about how to help protect the environment.`,
    questions: [
      mkTF(8, 1, "The idea of Earth Day began in 1960s because some people talked about the environment.", false, "Đoạn 1: *Few people talked or even thought about the environment* (rất ít người quan tâm nên ông Gaylord Nelson mới nảy ra ý tưởng) → **False**."),
      mkTF(8, 2, "The first Earth Day occurred everywhere around the world.", false, "Đoạn 1: *The first Earth Day was just in the United States* → **False**."),
      mkTF(8, 3, "The author spoke with all the drivers in automobiles to explain how inefficient and polluting that is.", false, "Đoạn 2: chỉ nói chuyện với *all the drivers in cars **which just had one person in them*** (tài xế đi một mình), không phải tất cả tài xế → **False**."),
      mkTF(8, 4, "The purpose of the activity is to make people talk about the environment.", true, "Đoạn 2: *You can do anything as long as it makes people of all ages come together for a few hours and talk about the environment* → **True**."),
      mkMcq(8, 5, "The underlined word \"save\" in the passage probably means __________.", ["help", "threaten", "provide", "protect"], 3, "**save (the planet)** = cứu/bảo vệ hành tinh → gần nghĩa nhất với **protect** (**D**)."),
      mkMcq(8, 6, "Which can be the best title for the passage?", ["Earth Day Celebration", "Earth Day History", "Environmental problems", "Environment-friendly people"], 0, "Cả bài kể về **việc tổ chức / hưởng ứng Ngày Trái Đất** → **A**."),
    ],
  },
  {
    id: "rd-test-9",
    skill: "reading",
    label: "Đề 9",
    title: "Reading — Passage 9: Information Technology in Education",
    description: "6 câu đọc hiểu về ảnh hưởng của công nghệ thông tin trong giáo dục tương lai.",
    durationMinutes: 15,
    passageTitle: "The Future of Education & Information Technology",
    passage: `Education is another area of social life in which information technology is changing the way we communicate. Today’s college students may not simply sit in a lecture or a library to learn about their field.

Through their computers and the wonders of virtual reality they can participate in lifelike simulated experiences and consider the following scenario of the future of education made possible through developments in information technology.

For children over the age of 10, daily attendance at schools is not compulsory. Yet, some of the older children attend school only once or twice weekly to get tutorial support or instruction from a teacher. For the most part, pupils are encouraged to work online from home. Students must complete a minimum number of study hours per year; however, they may make up these hours by studying at home at times that suit their family schedule.

They can log on early or late in the day and even join live classes in other countries. In order to ensure that each student is learning adequately, computer software will automatically monitor the number of hours a week each student studies online as well as that students’ learning materials and assessment activities. Reports will be available for parents and teachers. The software can then identify the best learning activities and condition for each individual student and generate similar activities. It can also identify areas of weak achievement and produce special programs adjusted to the students’ needs.`,
    questions: [
      mkTF(9, 1, "Information technology has few effects on how we communicate in education field.", false, "Đoạn 1: *information technology is changing the way we communicate* (ảnh hưởng lớn, đang thay đổi cách giao tiếp trong giáo dục) → **False**."),
      mkTF(9, 2, "Children who are older than 10 years old are required to go to school every day in a week.", false, "Đoạn 3: *For children over the age of 10, daily attendance at schools is not compulsory* (không bắt buộc đến trường mỗi ngày) → **False**."),
      mkTF(9, 3, "We can attend live classes overseas through a computer software.", true, "Đoạn 4: *and even join live classes in other countries* → **True**."),
      mkTF(9, 4, "Reports will notify parents and teachers how effectively students are going on.", true, "Đoạn 4: phần mềm theo dõi giờ học, tài liệu, bài kiểm tra và gửi báo cáo cho phụ huynh và giáo viên → **True**."),
      mkMcq(9, 5, "The underlined word “They” in the third paragraph refers to ______________________.", ["teachers", "students", "families", "computers"], 1, "Câu trước nói *Students must complete a minimum number of study hours...* nên **They** chỉ **students** (**B**)."),
      mkMcq(9, 6, "Which of the following might be the topic of the passage?", ["How virtual reality replaces traditional classrooms.", "The popularity of distance learning among young students.", "The effect of information technology on education.", "The role of computer software in modern education."], 2, "Cả bài xoay quanh **tác động của công nghệ thông tin lên giáo dục** → **C**."),
    ],
  },
  {
    id: "rd-test-10",
    skill: "reading",
    label: "Đề 10",
    title: "Reading — Passage 10: Exercise and Mental Health",
    description: "6 câu đọc hiểu về lợi ích của việc tập thể dục đối với sức khỏe tinh thần.",
    durationMinutes: 15,
    passageTitle: "Exercise and Mental Health",
    passage: `Exercise is widely recognized for its physical health benefits, but its positive effects on mental health are equally significant. Regular physical activity has been shown to reduce symptoms of stress, anxiety, and depression. This is largely due to the release of endorphins, natural chemicals in the brain that help improve mood, reduce pain, and promote a sense of well-being. These mood-boosting effects of exercise are often immediate, helping individuals feel better after even a short workout.

Additionally, exercise can improve sleep quality, which is essential for mental health. People who engage in regular physical activity tend to fall asleep more easily, stay asleep longer, and experience deeper, more restorative sleep. Better sleep can enhance memory, concentration, and cognitive function, making individuals feel more alert and focused throughout the day.

Exercise also plays a role in social well-being. Participating in group activities, such as fitness classes or team sports, allows individuals to connect with others, which helps reduce feelings of isolation and loneliness. Social interactions during physical activity create a supportive environment that promotes mental well-being.

While therapy and medication are often essential for managing mental health conditions, exercise is an affordable, accessible, and natural option that can significantly enhance treatment plans. It provides both immediate relief from stress and long-term benefits for emotional resilience.`,
    questions: [
      mkTF(10, 1, "Exercise is only beneficial for physical health, not mental health.", false, "Đoạn 1: *its positive effects on mental health are equally significant* → **False**."),
      mkTF(10, 2, "Endorphins released during exercise significantly alleviate stress and pain.", true, "Đoạn 1: *endorphins... help improve mood, reduce pain, and promote a sense of well-being* → **True**."),
      mkTF(10, 3, "Regular physical activity can improve sleep quality and cognitive function.", true, "Đoạn 2: *improve sleep quality... enhance memory, concentration, and cognitive function* → **True**."),
      mkTF(10, 4, "The social aspect of exercise has no impact on feelings of loneliness or isolation.", false, "Đoạn 3: hoạt động nhóm *helps reduce feelings of isolation and loneliness* → **False**."),
      mkMcq(10, 5, "According to the passage, one of the key mental health benefits of exercise is _______.", ["strengthening muscles and preventing injury", "reducing the need for social interactions", "improving sleep quality and cognitive function", "causing a decrease in physical endurance"], 2, "Đoạn 2 nêu rõ: **cải thiện chất lượng giấc ngủ và chức năng nhận thức** (**C**)."),
      mkMcq(10, 6, "Which of the following is NOT mentioned about exercise?", ["It is affordable, accessible, and natural", "It is expensive and exclusive", "It is a natural alternative to therapy", "It is accessible to most people"], 1, "Đoạn 4 nói tập thể dục *affordable, accessible, and natural*, không hề *expensive and exclusive* → **B**."),
    ],
  },
];
