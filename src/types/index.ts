export type Subject = "toan" | "anh";

export type MathCategory =
  | "bai_1"
  | "bai_2"
  | "bai_3"
  | "bai_4"
  | "bai_5"
  | "bai_6"
  | "bai_7";

export type EnglishCategory =
  | "multiple_choice"
  | "pronunciation"
  | "stress"
  | "signs"
  | "reading"
  | "cloze"
  | "wordform"
  | "dictionary"
  | "rewrite"
  | "vocabulary"
  | "grammar";

export interface DictionaryEntry {
  word: string;
  phonetic: string;
  pos: string;
  definitions: {
    meaning: string;
    examples: string[];
  }[];
}

export type QuestionCategory = MathCategory | EnglishCategory;
export type Difficulty = "easy" | "medium" | "hard";

export interface QuestionItem {
  id: string;
  subject: Subject;
  category: QuestionCategory;
  difficulty: Difficulty;
  qtype: "mcq" | "essay" | "input";
  points?: number;
  prompt: string;
  promptImages?: string[];
  options?: string[];
  correctIndex?: number;
  answer?: string;
  acceptedAnswers?: string[];
  baseWord?: string;
  rewritePrefix?: string;
  solution: string;
  solutionImage?: string;
  hint?: string;
  sourceLabel?: string;
  signText?: string;
  signImage?: string;
  signKind?: "notice" | "email" | "prohibit" | "warning" | "info" | "eco" | "label";
  dictEntry?: DictionaryEntry;
}

export interface FlashcardItem {
  id: string;
  deckId: string;
  term: string;
  phonetic?: string;
  partOfSpeech?: string;
  meaning: string;
  example?: string;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  topic: string;
  description: string;
  color: string;
  cards: FlashcardItem[];
}

export interface MathExamSet {
  id: string;
  label: string;
  title: string;
  description: string;
  questionIds: string[];
  cum?: number;
  deSo?: number;
}

export interface ExamSet {
  id: string;
  subject: Subject;
  examKind: "practice" | "mock_60";
  title: string;
  description: string;
  durationMinutes: number;
  questionIds: string[];
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  subject: Subject;
  score: number;
  correctCount: number;
  totalCount: number;
  wrongQuestionIds: string[];
  durationSeconds: number;
  createdAt: string;
  mcqAnswers?: Record<string, number>;
  textAnswers?: Record<string, string>;
}

export interface CommunityComment {
  id: string;
  authorName: string;
  body: string;
  createdAt: string;
}

export type PostModerationStatus = "pending" | "approved" | "rejected";

export interface CommunityPost {
  id: string;
  authorName: string;
  authorEmail?: string;
  anonymous?: boolean;
  title: string;
  body: string;
  images?: string[];
  tag: "Toán" | "Tiếng Anh" | "Mẹo ôn thi" | "Hỏi bài";
  likesCount: number;
  likedByMe?: boolean;
  pinned?: boolean;
  hidden?: boolean;
  reported?: boolean;
  status?: PostModerationStatus;
  createdAt: string;
  comments: CommunityComment[];
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  className: string;
  role: "student" | "teacher";
  mode: "supabase" | "local";
}

export const MATH_STRUCTURE: {
  id: MathCategory;
  label: string;
  points: string;
  desc: string;
}[] = [
  { id: "bai_1", label: "Bài 1", points: "1,5 điểm", desc: "Đồ thị và điểm trên parabol y = ax²." },
  { id: "bai_2", label: "Bài 2", points: "1,0 điểm", desc: "Điều kiện có nghiệm phương trình bậc hai và Vi-ét." },
  { id: "bai_3", label: "Bài 3", points: "1,5 điểm", desc: "Xác suất, thống kê thực tế." },
  { id: "bai_4", label: "Bài 4", points: "1,0 điểm", desc: "Biểu thức theo x trong tình huống thực tế." },
  { id: "bai_5", label: "Bài 5", points: "1,0 điểm", desc: "Hình học ứng dụng (chu vi, diện tích, khối hình)." },
  { id: "bai_6", label: "Bài 6", points: "1,0 điểm", desc: "Hệ / bất phương trình bậc nhất hai ẩn thực tế." },
  { id: "bai_7", label: "Bài 7", points: "3,0 điểm", desc: "Hình học phẳng 3 ý (tứ giác nội tiếp, hệ thức/đồng quy, tính toán)." },
];

export const ENGLISH_SKILLS: {
  id: EnglishCategory;
  label: string;
  desc: string;
}[] = [
  { id: "multiple_choice", label: "Bứt phá trắc nghiệm", desc: "Tổng hợp ngữ pháp, từ vựng, giới từ, giao tiếp." },
  { id: "pronunciation", label: "Phát âm", desc: "Chọn từ có phần gạch chân phát âm khác." },
  { id: "stress", label: "Trọng âm", desc: "Chọn từ có vị trí trọng âm khác." },
  { id: "signs", label: "Biển báo & Thông báo", desc: "Đọc hiểu biển báo, nhãn mác, email và thông báo ngắn." },
  { id: "reading", label: "Reading (Đọc hiểu)", desc: "10 bài đọc hiểu gồm câu hỏi True/False và trắc nghiệm." },
  { id: "cloze", label: "Đục lỗ (Cloze Test)", desc: "5 đề điền từ vào đoạn văn (mỗi đề 2 bài · 12 câu)." },
  { id: "wordform", label: "Word Form (Từ loại)", desc: "7 đề tự điền dạng đúng của từ (~25 câu/đề · 45p)." },
  { id: "dictionary", label: "Từ điển (Dictionary)", desc: "6 đề · 30 từ điển (mỗi đề 5 từ · 10 câu điền cụm từ)." },
  { id: "rewrite", label: "Bứt phá viết câu", desc: "5 đề · 120 câu viết lại câu (mỗi đề 25 câu · 60p)." },
];
