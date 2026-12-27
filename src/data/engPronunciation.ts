import type { QuestionItem } from "@/types";
import { shuffleSkillTestSets } from "@/lib/shuffleSkillSets";

export interface SkillTestSet {
  id: string;
  skill: "pronunciation" | "stress" | "multiple_choice" | "signs" | "reading" | "cloze" | "wordform" | "dictionary" | "rewrite";
  label: string;
  title: string;
  description: string;
  durationMinutes: number;
  passageTitle?: string;
  passage?: string;
  questions: QuestionItem[];
}

const mk = (
  n: number,
  options: [string, string, string, string],
  correctIndex: number,
  solution: string
): QuestionItem => ({
  id: `pro-${n}`,
  subject: "anh",
  category: "pronunciation",
  difficulty: n <= 20 ? "easy" : n <= 40 ? "medium" : "hard",
  qtype: "mcq",
  prompt: "Which word has the underlined part pronounced differently from that of the others?",
  options,
  correctIndex,
  solution,
  sourceLabel: `Phát âm · Câu ${n}`,
});

const RAW_PRONUNCIATION_TESTS: SkillTestSet[] = [
  {
    id: "pro-test-1",
    skill: "pronunciation",
    label: "Test 1",
    title: "Phát âm — Đề 1 (Câu 1–20)",
    description: "20 câu trắc nghiệm luyện nhận diện âm nguyên âm, phụ âm và đuôi -ed / -s / -es.",
    durationMinutes: 30,
    questions: [
      mk(1, ["pass**e**nger", "s**e**veral", "b**e**ginner", "r**e**pair"], 1, "**several** có âm `e` đọc là **/e/**; các từ còn lại đọc là **/ɪ/** hoặc **/ə/**."),
      mk(2, ["rank**ed**", "prov**ed**", "gain**ed**", "prepar**ed**"], 0, "**ranked** có đuôi `-ed` đọc là **/t/** (sau âm /k/); các từ còn lại đọc là **/d/**."),
      mk(3, ["cl**a**y", "pl**a**ne", "b**a**mboo", "tr**a**ce"], 2, "**bamboo** có âm `a` đọc là **/æ/**; các từ còn lại đọc là **/eɪ/**."),
      mk(4, ["depress**ed**", "work**ed**", "communicat**ed**", "danc**ed**"], 2, "**communicated** có đuôi `-ed` đọc là **/ɪd/** (sau âm /t/); các từ còn lại đọc là **/t/**."),
      mk(5, ["c**u**lture", "st**u**dy", "cond**u**ct", "st**u**dent"], 3, "**student** có âm `u` đọc là **/juː/**; các từ còn lại đọc là **/ʌ/**."),
      mk(6, ["produc**es**", "wash**es**", "not**es**", "phras**es**"], 2, "**notes** có đuôi `-es` đọc là **/s/**; các từ còn lại đọc là **/ɪz/**."),
      mk(7, ["m**e**dical", "h**e**lpful", "**e**normous", "presid**e**ntial"], 2, "**enormous** có âm `e` đọc là **/ɪ/**; các từ còn lại đọc là **/e/**."),
      mk(8, ["manag**ed**", "caus**ed**", "tri**ed**", "fac**ed**"], 3, "**faced** có đuôi `-ed` đọc là **/t/** (sau âm /s/); các từ còn lại đọc là **/d/**."),
      mk(9, ["**a**dvantage", "p**a**rade", "**a**pplicant", "**a**ppliance"], 2, "**applicant** có âm `a` đầu đọc là **/æ/**; các từ còn lại đọc là **/ə/**."),
      mk(10, ["clos**es**", "cross**es**", "seasid**es**", "opin**es**"], 0, "Phát âm đuôi: **closes** /ɪz/, **crosses** /ɪz/, **seasides** /z/, **opines** /z/ (câu gốc trong đề có 2 từ mỗi nhóm)."),
      mk(11, ["sc**i**ence", "ins**i**de", "sp**i**rit", "s**i**mplicity"], 2, "**science, inside** có âm `i` đọc là **/aɪ/**; **spirit, simplicity** đọc là **/ɪ/**."),
      mk(12, ["per**s**onality", "**s**econd", "her**s**elf", "confu**s**ion"], 3, "**confusion** có âm `s` đọc là **/ʒ/**; các từ còn lại đọc là **/s/**."),
      mk(13, ["progr**a**m", "qu**a**lity", "v**a**lue", "**a**ction"], 1, "**quality** có âm `a` đọc là **/ɒ/**; các từ còn lại đọc là **/æ/**."),
      mk(14, ["clo**th**ing", "whe**th**er", "**th**ousand", "nor**th**ern"], 2, "**thousand** có âm `th` đọc là **/θ/**; các từ còn lại đọc là **/ð/**."),
      mk(15, ["pr**i**ority", "w**i**sdom", "trad**i**ng", "**i**nsect"], 0, "**priority** có âm `i` đọc là **/aɪ/**; các từ còn lại đọc là **/ɪ/**."),
      mk(16, ["**g**irlfriend", "for**g**iveness", "re**g**ard", "dan**g**er"], 3, "**danger** có âm `g` đọc là **/dʒ/**; các từ còn lại đọc là **/ɡ/**."),
      mk(17, ["elimin**a**te", "deliber**a**te", "communic**a**te", "deb**a**te"], 1, "**deliberate** (tính từ) có `a` đọc là **/ə/**; các từ còn lại đọc là **/eɪ/**."),
      mk(18, ["**t**eacher", "struc**t**ure", "prac**t**ice", "ar**t**icle"], 1, "**structure** có âm `t` đọc là **/tʃ/**; các từ còn lại đọc là **/t/**."),
      mk(19, ["t**i**ssue", "conv**i**ct", "div**i**ng", "ret**i**re"], 0, "**tissue, convict** có `i` đọc là **/ɪ/**; **diving, retire** đọc là **/aɪ/**."),
      mk(20, ["furni**t**ure", "jus**t**ice", "de**t**ail", "ar**t**ist"], 0, "**furniture** có âm `t` đọc là **/tʃ/**; các từ còn lại đọc là **/t/**."),
    ],
  },
  {
    id: "pro-test-2",
    skill: "pronunciation",
    label: "Test 2",
    title: "Phát âm — Đề 2 (Câu 21–40)",
    description: "20 câu trắc nghiệm nâng cao về nguyên âm, phụ âm đặc biệt và đuôi -ed / -s / -es.",
    durationMinutes: 30,
    questions: [
      mk(21, ["ce**i**ling", "meanwh**i**le", "m**i**rror", "sol**i**d"], 1, "**meanwhile** có `i` đọc là **/aɪ/**; các từ còn lại đọc là **/ɪ/** hoặc **/iː/** (ceiling)."),
      mk(22, ["con**s**umption", "thou**s**and", "ab**s**olute", "**s**uffer"], 1, "**thousand** có âm `s` đọc là **/z/**; các từ còn lại đọc là **/s/**."),
      mk(23, ["**e**lectrify", "**e**xplore", "inv**e**nt", "d**e**pend"], 2, "**invent** có âm `e` gạch chân đọc là **/e/**; các từ còn lại đọc là **/ɪ/**."),
      mk(24, ["lak**es**", "classmat**es**", "grap**es**", "templ**es**"], 3, "**temples** có đuôi `-es` đọc là **/z/**; các từ còn lại đọc là **/s/**."),
      mk(25, ["**a**nd", "sn**a**ck", "sp**a**m", "st**a**ge"], 3, "**stage** có âm `a` đọc là **/eɪ/**; các từ còn lại đọc là **/æ/**."),
      mk(26, ["wick**ed**", "nak**ed**", "ag**ed**", "call**ed**"], 3, "**called** có đuôi `-ed` đọc là **/d/**; **wicked, naked, aged** (tính từ) đều đọc là **/ɪd/**."),
      mk(27, ["coll**a**pse", "m**a**ster", "d**a**mage", "**a**dmire"], 1, "**master** có âm `a` đọc là **/ɑː/**; các từ còn lại đọc là **/ə/** hoặc **/æ/**."),
      mk(28, ["**e**lection", "m**e**ntality", "wint**e**r", "capta**i**n"], 1, "**mentality** có âm `e` đọc là **/e/**; các từ còn lại đọc là **/ɪ/** hoặc **/ə/**."),
      mk(29, ["**a**spect", "imp**a**ct", "ch**a**llenge", "h**a**rdware"], 3, "**hardware** có âm `a` đọc là **/ɑː/**; các từ còn lại đọc là **/æ/**."),
      mk(30, ["**d**ecide", "consi**d**er", "gra**d**uate", "inclu**d**e"], 2, "**graduate** có âm `d` đọc là **/dʒ/**; các từ còn lại đọc là **/d/**."),
      mk(31, ["d**i**stance", "del**i**ght", "suppl**i**er", "**i**dentity"], 0, "**distance** có âm `i` đọc là **/ɪ/**; các từ còn lại đọc là **/aɪ/**."),
      mk(32, ["watch**ed**", "touch**ed**", "finish**ed**", "surround**ed**"], 3, "**surrounded** có đuôi `-ed` đọc là **/ɪd/**; các từ còn lại đọc là **/t/**."),
      mk(33, ["**i**mprovement", "t**i**mepass", "even**i**ng", "m**i**llion"], 1, "**timepass** có âm `i` đọc là **/aɪ/**; các từ còn lại đọc là **/ɪ/**."),
      mk(34, ["arriv**ed**", "decid**ed**", "enjoy**ed**", "contain**ed**"], 1, "**decided** có đuôi `-ed` đọc là **/ɪd/**; các từ còn lại đọc là **/d/**."),
      mk(35, ["rec**i**te", "inv**i**te", "**i**ntend", "un**i**te"], 2, "**intend** có âm `i` đọc là **/ɪ/**; các từ còn lại đọc là **/aɪ/**."),
      mk(36, ["applica**tion**", "diges**tion**", "communica**tion**", "informa**tion**"], 1, "**digestion** có đuôi `-tion` đọc là **/tʃən/**; các từ còn lại đọc là **/ʃn/**."),
      mk(37, ["reg**a**rd", "m**a**ster", "h**a**rvest", "d**a**mage"], 3, "**damage** có âm `a` đọc là **/æ/**; các từ còn lại đọc là **/ɑː/**."),
      mk(38, ["ser**g**eant", "mar**g**in", "sur**g**eon", "**g**uidance"], 3, "**guidance** có âm `g` đọc là **/ɡ/**; các từ còn lại đọc là **/dʒ/**."),
      mk(39, ["**c**ircular", "ex**c**ellent", "**c**entral", "deli**c**ious"], 3, "**delicious** có âm `c` đọc là **/ʃ/**; các từ còn lại đọc là **/s/**."),
      mk(40, ["watch**es**", "miss**es**", "mak**es**", "wish**es**"], 2, "**makes** có đuôi `-es` đọc là **/s/**; các từ còn lại đọc là **/ɪz/**."),
    ],
  },
  {
    id: "pro-test-3",
    skill: "pronunciation",
    label: "Test 3",
    title: "Phát âm — Đề 3 (Câu 41–60)",
    description: "20 câu tổng hợp luyện phát âm chuẩn thi tuyển sinh vào 10 TP.HCM.",
    durationMinutes: 30,
    questions: [
      mk(41, ["par**a**de", "adv**a**nce", "vill**a**ge", "rel**a**tive"], 2, "**village** có âm `a` đọc là **/ɪ/**; **parade** /eɪ/, **advance** /ɑː/, **relative** /ə/."),
      mk(42, ["movi**es**", "beach**es**", "experienc**es**", "exchang**es**"], 0, "**movies** có đuôi `-es` đọc là **/z/**; các từ còn lại đọc là **/ɪz/**."),
      mk(43, ["t**e**rrorist", "p**e**rfection", "**e**ssay", "d**e**crease"], 3, "**decrease** có âm `e` đầu đọc là **/ɪ/**; **terrorist, essay** đọc là **/e/**."),
      mk(44, ["widen**s**", "interest**s**", "laugh**s**", "develop**s**"], 0, "**widens** có đuôi `-s` đọc là **/z/**; các từ còn lại đọc là **/s/**."),
      mk(45, ["ultim**a**te", "celebr**a**te", "consider**a**te", "clim**a**te"], 1, "**celebrate** có `a` đọc là **/eɪ/**; các từ còn lại đọc là **/ə/**."),
      mk(46, ["test**ed**", "intend**ed**", "belov**ed**", "trapp**ed**"], 3, "**trapped** có đuôi `-ed` đọc là **/t/**; các từ còn lại đọc là **/ɪd/**."),
      mk(47, ["**e**xtend", "d**e**stroy", "r**e**sist", "b**e**long"], 0, "**extend** có âm `e` đầu đọc là **/ɪ/** hoặc **/e/**; các từ còn lại đọc là **/ɪ/**."),
      mk(48, ["scann**ed**", "explor**ed**", "avoid**ed**", "calm**ed**"], 2, "**avoided** có đuôi `-ed` đọc là **/ɪd/**; các từ còn lại đọc là **/d/**."),
      mk(49, ["i**ss**ue", "cro**ss**walk", "acce**ss**", "le**ss**on"], 0, "**issue** có âm `ss` đọc là **/ʃ/**; các từ còn lại đọc là **/s/**."),
      mk(50, ["collect**s**", "drop**s**", "fine**s**", "make**s**"], 2, "**fines** có đuôi `-s` đọc là **/z/**; các từ còn lại đọc là **/s/**."),
      mk(51, ["m**a**ss", "tr**a**sh", "g**a**me", "w**a**sh"], 2, "**game** có âm `a` đọc là **/eɪ/**; **mass, trash** là **/æ/**, **wash** là **/ɒ/**."),
      mk(52, ["tast**es**", "wash**es**", "bus**es**", "arrang**es**"], 0, "**tastes** có đuôi `-es` đọc là **/s/**; các từ còn lại đọc là **/ɪz/**."),
      mk(53, ["newspap**e**r", "excitem**e**nt", "conveni**e**nce", "prev**e**ntion"], 3, "**prevention** có âm `e` gạch chân đọc là **/e/**; các từ còn lại đọc là **/ə/**."),
      mk(54, ["invit**es**", "earthquak**es**", "vas**es**", "telescop**es**"], 2, "**vases** có đuôi `-es` đọc là **/ɪz/**; các từ còn lại đọc là **/s/**."),
      mk(55, ["mach**i**ne", "dest**i**nation", "ass**i**stant", "perform**a**nce"], 0, "**machine** có âm `i` đọc là **/iː/**; các từ còn lại đọc là **/ɪ/** hoặc **/ə/**."),
      mk(56, ["imagin**es**", "encourag**es**", "guid**es**", "becom**es**"], 1, "**encourages** có đuôi `-es` đọc là **/ɪz/**; các từ còn lại đọc là **/z/**."),
      mk(57, ["adole**s**cent", "e**s**sential", "effe**c**tive", "ne**c**essary"], 1, "**essential** có âm `ss` đọc là **/ʃ/**; các từ còn lại đọc là **/s/** hoặc **/k/**."),
      mk(58, ["climb**ed**", "copi**ed**", "forc**ed**", "aim**ed**"], 2, "**forced** có đuôi `-ed` đọc là **/t/**; các từ còn lại đọc là **/d/**."),
      mk(59, ["val**u**e", "comm**u**nicate", "s**u**cceed", "red**u**ce"], 2, "**succeed** có âm `u` đọc là **/ə/**; các từ còn lại đọc là **/juː/**."),
      mk(60, ["**ch**ef", "**ch**eck", "**ch**eese", "**ch**oose"], 0, "**chef** có âm `ch` đọc là **/ʃ/**; các từ còn lại đọc là **/tʃ/**."),
    ],
  },
];

export const PRONUNCIATION_TESTS: SkillTestSet[] = shuffleSkillTestSets(
  RAW_PRONUNCIATION_TESTS,
  "2k12-pronunciation-shuffled-v1"
);
