import { MathExamSet, QuestionItem } from "@/types";

export const MATH_SETS_CUM_1_2: MathExamSet[] = [
  {
    id: "cum1-de1",
    cum: 1,
    deSo: 1,
    label: "Cụm 1 · Đề tham khảo 1",
    title: "Cụm 1 – Đề tham khảo 1 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c1d1-b1",
      "toan-c1d1-b2",
      "toan-c1d1-b3",
      "toan-c1d1-b4",
      "toan-c1d1-b5",
      "toan-c1d1-b6",
      "toan-c1d1-b7",
    ],
  },
  {
    id: "cum1-de2",
    cum: 1,
    deSo: 2,
    label: "Cụm 1 · Đề tham khảo 2",
    title: "Cụm 1 – Đề tham khảo 2 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c1d2-b1",
      "toan-c1d2-b2",
      "toan-c1d2-b3",
      "toan-c1d2-b4",
      "toan-c1d2-b5",
      "toan-c1d2-b6",
      "toan-c1d2-b7",
    ],
  },
  {
    id: "cum1-de3",
    cum: 1,
    deSo: 3,
    label: "Cụm 1 · Đề tham khảo 3",
    title: "Cụm 1 – Đề tham khảo 3 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c1d3-b1",
      "toan-c1d3-b2",
      "toan-c1d3-b3",
      "toan-c1d3-b4",
      "toan-c1d3-b5",
      "toan-c1d3-b6",
      "toan-c1d3-b7",
    ],
  },
  {
    id: "cum2-de1",
    cum: 2,
    deSo: 1,
    label: "Cụm 2 · Đề tham khảo 1",
    title: "Cụm 2 – Đề tham khảo 1 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c2d1-b1",
      "toan-c2d1-b2",
      "toan-c2d1-b3",
      "toan-c2d1-b4",
      "toan-c2d1-b5",
      "toan-c2d1-b6",
      "toan-c2d1-b7",
    ],
  },
  {
    id: "cum2-de2",
    cum: 2,
    deSo: 2,
    label: "Cụm 2 · Đề tham khảo 2",
    title: "Cụm 2 – Đề tham khảo 2 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c2d2-b1",
      "toan-c2d2-b2",
      "toan-c2d2-b3",
      "toan-c2d2-b4",
      "toan-c2d2-b5",
      "toan-c2d2-b6",
      "toan-c2d2-b7",
    ],
  },
  {
    id: "cum2-de3",
    cum: 2,
    deSo: 3,
    label: "Cụm 2 · Đề tham khảo 3",
    title: "Cụm 2 – Đề tham khảo 3 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c2d3-b1",
      "toan-c2d3-b2",
      "toan-c2d3-b3",
      "toan-c2d3-b4",
      "toan-c2d3-b5",
      "toan-c2d3-b6",
      "toan-c2d3-b7",
    ],
  },
];

export const MATH_QUESTIONS_CUM_1_2: QuestionItem[] = [
  // ==================== CỤM 1 - ĐỀ 1 ====================
  {
    id: "toan-c1d1-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 1 – Đề 1 · Bài 1",
    prompt: `Cho hàm số $(P): y = \\dfrac{x^2}{4}$.

a) Vẽ đồ thị $(P)$.

b) Tìm điểm $K$ thuộc $(P)$ có tung độ nhỏ hơn hoành độ $1$ đơn vị.`,
    hint: `Tung độ nhỏ hơn hoành độ $1$ đơn vị nghĩa là $y = x - 1$. Thay vào $y = \\dfrac{x^2}{4}$ để giải phương trình bậc hai.`,
    solutionImage: "/math/c1-d1-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = \\dfrac{x^2}{4}$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm $K$ có tung độ nhỏ hơn hoành độ $1$ đơn vị nên $y = x - 1$.

Ta có phương trình:
$$x - 1 = \\dfrac{x^2}{4}$$
$$\\dfrac{x^2}{4} - x + 1 = 0$$

Suy ra $x = 2$.

Với $x = 2$ suy ra $y = 1$.

Vậy tọa độ điểm cần tìm là $(2; 1)$.`,
  },
  {
    id: "toan-c1d1-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 1 · Bài 2",
    prompt: `Cho phương trình $3x^2 + 2x - 5 = 0$.

a) Chứng minh phương trình trên có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, tính giá trị của biểu thức: $T = (x_1 - 2x_2)(x_2 - x_1) + x_2^2$.`,
    hint: `Tính $\\Delta = b^2 - 4ac > 0$, sau đó khai triển $T$ và đưa về $x_1 + x_2$ và $x_1x_2$ theo định lí Viète.`,
    solution: `**a)** Ta có $3x^2 + 2x - 5 = 0$ ($a = 3; b = 2; c = -5$).

Ta có $\\Delta = b^2 - 4ac = 2^2 - 4 \\cdot 3 \\cdot (-5) = 4 + 60 = 64 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{2}{3} \\\\ x_1x_2 = \\dfrac{c}{a} = -\\dfrac{5}{3} \\end{cases}$$

$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(-\\dfrac{2}{3}\\right)^2 - 2 \\cdot \\left(-\\dfrac{5}{3}\\right) = \\dfrac{34}{9}$$

Ta có:
$$T = x_1x_2 - x_1^2 - 2x_2^2 + 2x_1x_2 + x_2^2$$
$$T = 3x_1x_2 - (x_1^2 + x_2^2)$$
$$T = 3 \\cdot \\left(-\\dfrac{5}{3}\\right) - \\dfrac{34}{9}$$
$$T = -\\dfrac{79}{9}$$`,
  },
  {
    id: "toan-c1d1-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 1 – Đề 1 · Bài 3",
    prompt: `Thời gian tự học tại nhà của bạn Tú trong một tuần được biểu diễn trong biểu đồ cột sau đây:

a) Tính thời gian trung bình bạn Tú tự học tại nhà mỗi ngày trong một tuần.

b) Chọn ngẫu nhiên một ngày trong tuần, tính xác suất của các biến cố sau:
- $A$: "Ngày được chọn có thời gian tự học tại nhà của bạn Tú lớn hơn $170$ phút".
- $B$: "Ngày được chọn có thời gian tự học tại nhà của bạn Tú không quá $160$ phút".`,
    promptImages: ["/math/c1-d1-b3.png"],
    hint: `Đọc số phút từng ngày từ biểu đồ: $162, 135, 170, 150, 180, 175, 190$. Lưu ý "lớn hơn $170$" không lấy $170$, còn "không quá $160$" là $\\le 160$.`,
    solution: `**a)** Tổng thời gian tự học của Tú trong tuần là:
$$162 + 135 + 170 + 150 + 180 + 175 + 190 = 1162\\text{ (phút)}$$

Thời gian trung bình bạn Tú tự học tại nhà mỗi ngày là:
$$\\dfrac{1162}{7} = 166\\text{ (phút)}$$

**b)** Gọi không gian mẫu là $\\Omega$.

Tập hợp các ngày trong tuần là:
$$\\Omega = \\{\\text{Thứ 2; Thứ 3; Thứ 4; Thứ 5; Thứ 6; Thứ 7; CN}\\}$$

Suy ra $n(\\Omega) = 7$.

Xét biến cố $A$: “Ngày được chọn có thời gian tự học tại nhà của bạn Tú lớn hơn $170$ phút”.

Các ngày thuận lợi cho biến cố $A$ là: Thứ 6 ($180$), Thứ 7 ($175$), Chủ nhật ($190$). Suy ra $n(A) = 3$.

Xác suất của biến cố $A$ là $P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{3}{7}$.

Xét biến cố $B$: “Ngày được chọn có thời gian tự học tại nhà của bạn Tú không quá $160$ phút”.

Các ngày thuận lợi cho biến cố $B$ là: Thứ 3 ($135$), Thứ 5 ($150$). Suy ra $n(B) = 2$.

Xác suất của biến cố $B$ là $P(B) = \\dfrac{n(B)}{n(\\Omega)} = \\dfrac{2}{7}$.`,
  },
  {
    id: "toan-c1d1-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 1 · Bài 4",
    prompt: `Trên một miếng đất hình chữ nhật có chiều rộng là $x$ (m) ($x > 0$), chiều dài là $2x + 10$ (m), người ta làm một lối đi hình bình hành có bề rộng là $2$ m. Phần còn lại là hai miếng đất hình thang vuông có diện tích bằng nhau, người ta dự kiến trồng hoa hồng và hoa cúc.

a) Viết biểu thức $A$ biểu diễn diện tích trồng hoa hồng theo $x$.

b) Người ta dự kiến lát sỏi lối đi, chi phí cho mỗi mét vuông lát sỏi hết $120$ nghìn đồng. Hỏi chi phí để làm lối đi là bao nhiêu? Biết diện tích miếng đất trồng hoa hồng là $45\\text{ m}^2$.`,
    promptImages: ["/math/c1-d1-b4.png"],
    hint: `Diện tích lối đi hình bình hành bằng cạnh đáy ($2$ m) nhân chiều cao ($x$ m). Lấy diện tích hình chữ nhật trừ lối đi rồi chia đôi.`,
    solution: `**a)** Diện tích của lối đi hình bình hành là $2 \\cdot x = 2x\\text{ (m}^2)$.

Diện tích của cả miếng đất hình chữ nhật là $x(2x + 10) = 2x^2 + 10x\\text{ (m}^2)$.

Diện tích phần đất còn lại để trồng hoa là:
$$2x^2 + 10x - 2x = 2x^2 + 8x\\text{ (m}^2)$$

Vì hai miếng đất trồng hoa có diện tích bằng nhau nên diện tích trồng hoa hồng là:
$$A = (2x^2 + 8x) : 2 = x^2 + 4x$$

Vậy biểu thức cần tìm là $A = x^2 + 4x$.

**b)** Theo đề bài, diện tích trồng hoa hồng là $45\\text{ m}^2$ nên ta có phương trình:
$$x^2 + 4x = 45$$
$$x^2 + 4x - 45 = 0$$
$$x_1 = 5 \\text{ (nhận vì } x > 0\\text{)}; \\quad x_2 = -9 \\text{ (loại)}$$

Với $x = 5$, diện tích của lối đi là:
$$S = 2 \\cdot 5 = 10\\text{ (m}^2)$$

Chi phí để làm lối đi là:
$$10 \\cdot 120\\,000 = 1\\,200\\,000\\text{ (đồng)}$$

Vậy chi phí cần tìm là $1\\,200\\,000$ đồng.`,
  },
  {
    id: "toan-c1d1-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 1 · Bài 5",
    prompt: `Trong hình vẽ, $6$ lon nước ngọt hình trụ được đặt sát nhau trong thùng carton có dạng hình hộp chữ nhật. Mỗi lon có đường kính $7$ cm và chiều cao $11$ cm.

a) Tính thể tích thùng carton.

b) Tính thể tích phần còn trống trong thùng carton khi đựng $6$ lon nước ngọt (các kết quả làm tròn đến hàng đơn vị). Biết công thức tính thể tích khối trụ là $V = \\pi R^2 h$ ($R$ là bán kính đáy, $h$ là chiều cao).`,
    promptImages: ["/math/c1-d1-b5.png"],
    hint: `Thùng chứa $2$ hàng, mỗi hàng $3$ lon nên chiều dài $= 3 \\times 7$, chiều rộng $= 2 \\times 7$, chiều cao $= 11$.`,
    solution: `**a)** Vì thùng carton đựng vừa khít $6$ lon nước ngọt (xếp thành $2$ hàng, mỗi hàng $3$ lon hoặc ngược lại) nên kích thước của thùng là:
- Chiều dài của thùng là: $7 \\cdot 3 = 21$ (cm).
- Chiều rộng của thùng là: $7 \\cdot 2 = 14$ (cm).
- Chiều cao của thùng bằng chiều cao của lon nước: $11$ (cm).

Thể tích thùng carton là:
$$V_{\\text{thùng}} = 21 \\cdot 14 \\cdot 11 = 3234\\text{ (cm}^3)$$

Vậy thể tích thùng carton là $3234\\text{ cm}^3$.

**b)** Bán kính đáy của một lon nước ngọt là:
$$R = 7 : 2 = 3,5\\text{ (cm)}$$

Thể tích của một lon nước ngọt là:
$$V_{\\text{lon}} = \\pi R^2 h = \\pi \\cdot 3,5^2 \\cdot 11 = 134,75\\pi\\text{ cm}^3$$

Tổng thể tích của $6$ lon nước ngọt là:
$$V_{6\\text{ lon}} = 6 \\cdot 134,75\\pi = 808,5\\pi\\text{ cm}^3$$

Thể tích phần còn trống trong thùng carton là:
$$V_{\\text{trống}} = V_{\\text{thùng}} - V_{6\\text{ lon}} = 3234 - 808,5\\pi \\approx 694\\text{ cm}^3$$

Vậy thể tích phần còn trống là $694\\text{ cm}^3$.`,
  },
  {
    id: "toan-c1d1-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 1 · Bài 6",
    prompt: `Để đảm bảo dinh dưỡng trong bữa ăn hằng ngày thì mỗi gia đình $4$ thành viên cần $900$ đơn vị prôtêin và $400$ đơn vị lipit trong thức ăn hằng ngày. Mỗi kilôgam thịt bò chứa $800$ đơn vị prôtêin và $200$ đơn vị lipit, còn mỗi kilôgam thịt heo chứa $600$ đơn vị prôtêin và $400$ đơn vị lipit. Biết giá thịt bò là $100\\,000$ đồng/kg và thịt heo là $70\\,000$ đồng/kg. Tính tổng số tiền mua thịt bò và thịt heo để đảm bảo dinh dưỡng hằng ngày cho $4$ người?`,
    hint: `Gọi $x$ (kg) là lượng thịt bò, $y$ (kg) là lượng thịt heo ($x, y > 0$) và lập hệ phương trình theo prôtêin và lipit.`,
    solution: `Gọi $x$ (kg) là khối lượng thịt bò cần mua.

Gọi $y$ (kg) là khối lượng thịt heo cần mua ($x, y > 0$).

Vì tổng lượng prôtêin cần thiết cho gia đình là $900$ đơn vị nên ta có phương trình:
$$800x + 600y = 900 \\quad (1)$$

Vì tổng lượng lipit cần thiết cho gia đình là $400$ đơn vị nên ta có phương trình:
$$200x + 400y = 400 \\quad (2)$$

Từ $(1)$ và $(2)$ ta có hệ phương trình:
$$\\begin{cases} 800x + 600y = 900 \\\\ 200x + 400y = 400 \\end{cases} \\implies \\begin{cases} x = 0,6 \\\\ y = 0,7 \\end{cases}$$

Tổng số tiền cần để mua thịt bò và thịt heo là:
$$100\\,000 \\cdot 0,6 + 70\\,000 \\cdot 0,7 = 109\\,000\\text{ (đồng)}$$

Vậy tổng số tiền cần mua là $109\\,000$ đồng.`,
  },
  {
    id: "toan-c1d1-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 1 – Đề 1 · Bài 7",
    prompt: `Từ điểm $A$ nằm ngoài đường tròn $(O; R)$ vẽ hai tiếp tuyến $AB, AC$ ($B, C$ là tiếp điểm). Vẽ đường kính $BD$ của đường tròn $(O)$. Gọi $K$ là hình chiếu của $C$ trên $BD$, $CK$ cắt $AD$ tại $I$. Gọi $H$ là giao điểm của $OA$ và $BC$.

a) Chứng minh: Tứ giác $ABOC$ nội tiếp và $AO \\perp BC$.

b) Chứng minh: $I$ là trung điểm của $CK$.

c) Đường thẳng $BD$ và đường thẳng $AC$ cắt nhau tại $S$. Tia $SI$ cắt $AB$ tại $M$. Giả sử $OA = 2R$. Hãy tính diện tích của tứ giác $AMOC$ theo $R$.`,
    hint: `a) $\\widehat{ABO} = \\widehat{ACO} = 90^\\circ$. b) $CK \\parallel AB \\implies \\dfrac{IK}{AB} = \\dfrac{DK}{DB} = \\dfrac{DK}{2R}$ và $\\triangle DKC \\backsim \\triangle OBA$. c) Thales từ $S$ chứng minh $M$ là trung điểm $AB$.`,
    solutionImage: "/math/c1-d1-b7-sol.png",
    solution: `**a) Chứng minh: Tứ giác $ABOC$ nội tiếp và $AO \\perp BC$.**

Xét $\\triangle ABO$ vuông tại $B$ (do $AB \\perp OB$). Suy ra $\\triangle ABO$ nội tiếp đường tròn đường kính $AO$. $(1)$

Xét $\\triangle ACO$ vuông tại $C$ (do $AC \\perp OC$). Suy ra $\\triangle ACO$ nội tiếp đường tròn đường kính $AO$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $A, B, O, C$ cùng thuộc một đường tròn đường kính $AO$. Suy ra tứ giác $ABOC$ nội tiếp.

Ta có:
$$\\begin{cases} AB = AC \\text{ (tính chất 2 tiếp tuyến cắt nhau)} \\\\ OB = OC = R \\end{cases}$$
$\\implies OA$ là trung trực của $BC \\implies OA \\perp BC$ tại $H$.

**b) Chứng minh: $I$ là trung điểm của $CK$.**

Ta có $AB \\perp BD$ ($AB$ là tiếp tuyến tại $B$ của đường kính $BD$) và $CK \\perp BD$ (giả thiết) $\\implies CK \\parallel AB$.

Xét $\\triangle DAB$ có $CK \\parallel AB$. Theo hệ quả định lý Thales:
$$\\dfrac{IK}{AB} = \\dfrac{DK}{DB} = \\dfrac{DK}{2R} \\quad (3)$$

Ta có $\\widehat{BCD} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $BD$) $\\implies BC \\perp CD$, kết hợp $OA \\perp BC$ suy ra $OA \\parallel CD$.

Xét $\\triangle DKC$ và $\\triangle BOA$ có:
$$\\begin{cases} \\widehat{CKD} = \\widehat{OBA} = 90^\\circ \\\\ \\widehat{KDC} = \\widehat{BOA} \\text{ (2 góc đồng vị)} \\end{cases} \\implies \\triangle DKC \\backsim \\triangle OBA \\text{ (g-g)}$$

Suy ra:
$$\\dfrac{CK}{BA} = \\dfrac{DK}{BO} = \\dfrac{DK}{R} \\quad (4)$$

Từ $(3)$ và $(4)$ suy ra $IK = \\dfrac{1}{2}CK$. Vậy $I$ là trung điểm của $CK$.

**c) Tính diện tích của tứ giác $AMOC$ theo $R$.**

$\\triangle ACO$ vuông tại $C$: $AC^2 + OC^2 = OA^2$ (định lý Pythagore).

$AC^2 + R^2 = (2R)^2 \\implies AC^2 = 3R^2 \\implies AC = R\\sqrt{3}$.

Diện tích $\\triangle ACO$ là: $S_{ACO} = \\dfrac{1}{2}OC \\cdot AC = \\dfrac{1}{2} \\cdot R \\cdot R\\sqrt{3} = \\dfrac{R^2\\sqrt{3}}{2}$.

Vì $CK \\parallel AB$ (cmt), theo định lý Thales ta có:
- $\\dfrac{IC}{MA} = \\dfrac{SI}{SM}$ (áp dụng cho $\\triangle SMA$ và $\\triangle SIC$).
- $\\dfrac{IK}{MB} = \\dfrac{SI}{SM}$ (áp dụng cho $\\triangle SMB$ và $\\triangle SIK$).

Suy ra $\\dfrac{IC}{MA} = \\dfrac{IK}{MB}$. Mà $IC = IK$ (cmt) nên $MA = MB$. Suy ra $M$ là trung điểm của $AB$.

$\\triangle ABO$ vuông tại $B$: $AB^2 + OB^2 = OA^2$ (định lý Pythagore) $\\implies AB^2 = (2R)^2 - R^2 = 3R^2 \\implies AB = R\\sqrt{3}$.

Diện tích $\\triangle ABO$ là: $S_{ABO} = \\dfrac{1}{2}OB \\cdot AB = \\dfrac{1}{2} \\cdot R \\cdot R\\sqrt{3} = \\dfrac{R^2\\sqrt{3}}{2}$.

Vì $M$ là trung điểm của $AB$ nên $S_{AMO} = \\dfrac{1}{2}S_{ABO} = \\dfrac{1}{2} \\cdot \\dfrac{R^2\\sqrt{3}}{2} = \\dfrac{R^2\\sqrt{3}}{4}$.

Diện tích tứ giác $AMOC$ là:
$$S_{AMOC} = S_{AMO} + S_{ACO} = \\dfrac{R^2\\sqrt{3}}{4} + \\dfrac{R^2\\sqrt{3}}{2} = \\dfrac{3R^2\\sqrt{3}}{4}$$

Vậy diện tích tứ giác $AMOC$ là $\\dfrac{3R^2\\sqrt{3}}{4}$.`,
  },

  // ==================== CỤM 1 - ĐỀ 2 ====================
  {
    id: "toan-c1d2-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 1 – Đề 2 · Bài 1",
    prompt: `Cho parabol $(P): y = -\\dfrac{1}{2}x^2$.

a) Vẽ đồ thị $(P)$.

b) Tìm tọa độ điểm $M$ thuộc $(P)$ (khác gốc tọa độ) có hoành độ bằng $2$ lần tung độ.`,
    hint: `Hoành độ bằng $2$ lần tung độ nghĩa là $x = 2y \\implies y = \\dfrac{x}{2}$. Thay vào phương trình $(P)$.`,
    solutionImage: "/math/c1-d2-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = -\\dfrac{1}{2}x^2$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm $M$ có hoành độ bằng $2$ lần tung độ nên $x = 2y \\implies y = \\dfrac{x}{2}$.

Ta có phương trình:
$$\\dfrac{x}{2} = -\\dfrac{1}{2}x^2$$
$$\\dfrac{1}{2}x^2 + \\dfrac{1}{2}x = 0$$
$$x_1 = 0\\text{ (loại)}; \\quad x_2 = -1\\text{ (nhận)}$$

Với $x_2 = -1 \\implies y_2 = -\\dfrac{1}{2}$.

Vậy tọa độ điểm cần tìm là $M\\left(-1; -\\dfrac{1}{2}\\right)$.`,
  },
  {
    id: "toan-c1d2-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 2 · Bài 2",
    prompt: `Cho phương trình $x^2 - 5x + 1 = 0$.

a) Chứng minh phương trình trên có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, tính giá trị của biểu thức $A = \\dfrac{x_1^2 - 5}{x_2} + \\dfrac{x_2^2 - 5}{x_1}$.`,
    hint: `Quy đồng $A = \\dfrac{(x_1^3 + x_2^3) - 5(x_1 + x_2)}{x_1x_2}$ hoặc sử dụng $x_i^2 = 5x_i - 1$ để hạ bậc.`,
    solution: `**a)** Ta có $x^2 - 5x + 1 = 0$ ($a = 1; b = -5; c = 1$).

$\\Delta = b^2 - 4ac = (-5)^2 - 4 \\cdot 1 \\cdot 1 = 25 - 4 = 21 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = 5 \\\\ x_1x_2 = \\dfrac{c}{a} = 1 \\end{cases}$$

Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 5^2 - 2 \\cdot 1 = 23$.

Biến đổi biểu thức $A$:
$$A = \\dfrac{x_1(x_1^2 - 5) + x_2(x_2^2 - 5)}{x_1x_2} = \\dfrac{x_1^3 - 5x_1 + x_2^3 - 5x_2}{x_1x_2} = \\dfrac{(x_1^3 + x_2^3) - 5(x_1 + x_2)}{x_1x_2}$$

Ta tính $x_1^3 + x_2^3 = (x_1 + x_2)(x_1^2 - x_1x_2 + x_2^2) = 5 \\cdot (23 - 1) = 110$.

Thế giá trị vào biểu thức $A$:
$$A = \\dfrac{110 - 5 \\cdot 5}{1} = 85$$`,
  },
  {
    id: "toan-c1d2-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 1 – Đề 2 · Bài 3",
    prompt: `Biểu đồ cột kép bên dưới biểu diễn số học sinh khối 6 của trường THCS A trên địa bàn TP.HCM tham gia các câu lạc bộ do nhà trường tổ chức. Biết rằng mỗi bạn chỉ tham gia đúng một câu lạc bộ.

a) Câu lạc bộ nào có sự chênh lệch nhiều nhất giữa số nam sinh và nữ sinh?

b) Chọn ngẫu nhiên một học sinh khối 6. Tính xác suất của biến cố:
- $A$: "Học sinh được chọn là nữ".
- $B$: "Học sinh được chọn không tham gia câu lạc bộ bơi lội và câu lạc bộ khiêu vũ".`,
    promptImages: ["/math/c1-d2-b3.png"],
    hint: `Tính $|\\text{Nam} - \\text{Nữ}|$ ở từng CLB. Tổng số học sinh là $228$.`,
    solution: `**a)** Ta có sự chênh lệch số nam sinh và nữ sinh ở từng câu lạc bộ là:
- Cờ vua: $|28 - 15| = 13$ (học sinh).
- Dân ca: $|17 - 24| = 7$ (học sinh).
- Khiêu vũ: $|24 - 35| = 11$ (học sinh).
- Bơi lội: $|45 - 40| = 5$ (học sinh).

Vậy câu lạc bộ Cờ vua có sự chênh lệch nhiều nhất.

**b)** Số phần tử của không gian mẫu là tổng số học sinh khối 6:
$$n(\\Omega) = (28 + 15) + (17 + 24) + (24 + 35) + (45 + 40) = 228$$

Xét biến cố $A$: “Học sinh được chọn là nữ”.

Số kết quả thuận lợi cho biến cố $A$ là tổng số học sinh nữ:
$$n(A) = 15 + 24 + 35 + 40 = 114$$

Xác suất của biến cố $A$ là:
$$P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{114}{228} = \\dfrac{1}{2}$$

Xét biến cố $B$: “Học sinh được chọn không tham gia câu lạc bộ bơi lội và câu lạc bộ khiêu vũ”.

Tức là học sinh đó tham gia câu lạc bộ Cờ vua hoặc Dân ca.

Số kết quả thuận lợi cho biến cố $B$ là:
$$n(B) = (28 + 15) + (17 + 24) = 84$$

Xác suất của biến cố $B$ là:
$$P(B) = \\dfrac{n(B)}{n(\\Omega)} = \\dfrac{84}{228} = \\dfrac{7}{19}$$`,
  },
  {
    id: "toan-c1d2-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 2 · Bài 4",
    prompt: `Một khu vườn hình chữ nhật có chiều rộng là $x$ (mét), chiều dài là $y$ (mét) ($x, y > 0$). Bác Cường dự định xây một cái hồ hình tròn tiếp xúc với các cạnh của khu vườn như hình vẽ.

a) Viết biểu thức tính diện tích phần còn lại của khu vườn sau khi xây hồ theo $x$ và $y$.

b) Biết rằng khu vườn hình chữ nhật có chiều dài gấp ba lần chiều rộng và diện tích phần còn lại của khu vườn là $141,76\\text{ m}^2$. Tìm các kích thước ban đầu của khu vườn (lấy $\\pi = 3,14$).`,
    promptImages: ["/math/c1-d2-b4.png"],
    hint: `Hồ tròn tiếp xúc hai cạnh chiều dài nên đường kính hồ bằng $x \\implies$ bán kính $R = \\dfrac{x}{2}$.`,
    solution: `**a)** Diện tích hình chữ nhật là $xy\\text{ (m}^2)$.

Vì hồ hình tròn tiếp xúc với các cạnh chiều rộng của khu vườn nên đường kính của hồ bằng chiều rộng hình chữ nhật.

Bán kính của hồ hình tròn là $R = \\dfrac{x}{2}$ (m).

Diện tích hồ hình tròn là $S_{\\text{hồ}} = \\pi\\left(\\dfrac{x}{2}\\right)^2 = \\dfrac{\\pi x^2}{4}\\text{ (m}^2)$.

Diện tích phần còn lại của khu vườn là:
$$S_{\\text{cl}} = xy - \\dfrac{\\pi x^2}{4}\\text{ (m}^2)$$

**b)** Vì chiều dài gấp ba lần chiều rộng nên ta có $y = 3x$.

Thay $y = 3x$ và $\\pi = 3,14$ vào biểu thức diện tích phần còn lại, ta có:
$$S_{\\text{cl}} = x(3x) - 3,14 \\cdot \\dfrac{x^2}{4} = 3x^2 - 0,785x^2 = 2,215x^2$$

Theo đề bài, diện tích phần còn lại là $141,76\\text{ m}^2$ nên:
$$2,215x^2 = 141,76$$
$$2,215x^2 - 141,76 = 0$$
$$x_1 = 8\\text{ (nhận)}; \\quad x_2 = -8\\text{ (loại)}$$

Với $x = 8 \\implies y = 3 \\cdot 8 = 24$.

Vậy chiều rộng khu vườn là $8$ m và chiều dài khu vườn là $24$ m.`,
  },
  {
    id: "toan-c1d2-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 2 · Bài 5",
    prompt: `Một ống đựng các viên Sô-cô-la có dạng hình trụ với đường kính đáy là $4$ cm và chiều cao là $12$ cm. Mỗi viên sô-cô-la hình cầu với bán kính là $0,5$ cm.

a) Tính thể tích của ống sô-cô-la và thể tích của một viên sô-cô-la (tính theo đơn vị $\\text{cm}^3$ và làm tròn đến hàng phần trăm). Biết $V_{\\text{trụ}} = \\pi R^2 h$ và $V_{\\text{cầu}} = \\dfrac{4}{3}\\pi R^3$.

b) Biết rằng trong ống có một lớp không khí chiếm $10\\%$ thể tích của ống. Tính số viên sô-cô-la tối đa có thể chứa trong ống?`,
    promptImages: ["/math/c1-d2-b5.png"],
    hint: `Thể tích chứa sô-cô-la bằng $90\\% V_{\\text{trụ}}$. Lấy thể tích này chia cho thể tích $1$ viên và làm tròn xuống.`,
    solution: `**a)** Bán kính đáy của ống hình trụ là $R = 4 : 2 = 2$ (cm).

Thể tích của ống sô-cô-la hình trụ là:
$$V_{\\text{trụ}} = \\pi R^2 h = \\pi \\cdot 2^2 \\cdot 12 = 48\\pi \\approx 150,80\\text{ cm}^3$$

Thể tích của một viên sô-cô-la hình cầu là:
$$V_{\\text{cầu}} = \\dfrac{4}{3}\\pi r^3 = \\dfrac{4}{3}\\pi (0,5)^3 = \\dfrac{\\pi}{6} \\approx 0,52\\text{ cm}^3$$

**b)** Thể tích phần không khí trong ống là $10\\% \\cdot V_{\\text{trụ}}$.

Thể tích dành cho các viên sô-cô-la là:
$$V_{\\text{chứa}} = V_{\\text{trụ}} - 10\\% V_{\\text{trụ}} = 90\\% V_{\\text{trụ}} = 0,9 \\cdot 48\\pi = 43,2\\pi\\text{ (cm}^3)$$

Số viên sô-cô-la tối đa có thể chứa trong ống là:
$$n = \\dfrac{V_{\\text{chứa}}}{V_{\\text{cầu}}} = \\dfrac{43,2\\pi}{\\frac{\\pi}{6}} = 43,2 \\cdot 6 = 259,2$$

Vì số viên sô-cô-la phải là số nguyên nên số viên tối đa là $259$ viên.

Vậy ống có thể chứa tối đa $259$ viên sô-cô-la.`,
  },
  {
    id: "toan-c1d2-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 2 · Bài 6",
    prompt: `Hai bạn Hùng và Dũng cùng xuất phát từ trường đạp xe đến sân vận động để xem bóng đá. Biết rằng nếu cả hai cùng đạp xe bình thường thì vận tốc của Hùng gấp $2$ lần vận tốc của Dũng. Khi bắt đầu đi, cả hai cùng xuất phát bằng xe đạp. Nhưng sau khi đi được $30$ phút, xe của Hùng bị hỏng nên bạn ấy phải gửi xe lại và đi bộ nốt quãng đường còn lại đến sân vận động. Biết rằng cả hai bạn đến sân vận động cùng một lúc, vận tốc đạp xe của Dũng lại gấp $4$ lần vận tốc đi bộ của Hùng. Hỏi thời gian hai bạn đi từ trường đến sân vận động là bao nhiêu phút? (Giả sử vận tốc không đổi và thời gian gửi xe không đáng kể).`,
    hint: `Gọi $x$ (km/h) là vận tốc đạp xe của Dũng, $y$ (giờ) là thời gian đi tiếp sau $30$ phút. Lập phương trình quãng đường bằng nhau rồi rút gọn $x$.`,
    solution: `Đổi $30$ phút $= \\dfrac{1}{2}$ giờ.

Gọi $x$ (km/h) là vận tốc đạp xe của bạn Dũng ($x > 0$).

Gọi $y$ (giờ) là thời gian hai bạn đi tiếp từ lúc xe Hùng hỏng đến khi tới sân vận động ($y > 0$).

Vận tốc đạp xe của Hùng là $2x$ (km/h).

Vận tốc đi bộ của Hùng là $\\dfrac{x}{4}$ (km/h).

Quãng đường Dũng đi được trong toàn bộ thời gian là:
$$S_{\\text{Dũng}} = x\\left(\\dfrac{1}{2} + y\\right)\\text{ (km)}$$

Quãng đường Hùng đi được gồm quãng đường đạp xe (trong $30$ phút đầu) và đi bộ (trong thời gian $y$):
$$S_{\\text{Hùng}} = 2x \\cdot \\dfrac{1}{2} + \\dfrac{x}{4} \\cdot y = x + \\dfrac{xy}{4}\\text{ (km)}$$

Vì hai bạn cùng đi từ trường đến sân vận động nên quãng đường bằng nhau, ta có phương trình:
$$x\\left(\\dfrac{1}{2} + y\\right) = x + \\dfrac{xy}{4}$$
$$\\dfrac{1}{2}x + xy = x + \\dfrac{1}{4}xy$$
$$\\dfrac{3}{4}xy = \\dfrac{1}{2}x$$

Vì $x > 0$ nên chia hai vế cho $x$, ta được:
$$\\dfrac{3}{4}y = \\dfrac{1}{2} \\implies y = \\dfrac{1}{2} : \\dfrac{3}{4} = \\dfrac{2}{3}\\text{ (giờ)}$$

Tổng thời gian hai bạn đi từ trường đến sân vận động là:
$$t = \\dfrac{1}{2} + y = \\dfrac{1}{2} + \\dfrac{2}{3} = \\dfrac{7}{6}\\text{ (giờ)}$$

Đổi $\\dfrac{7}{6}$ giờ $= 70$ phút. Vậy thời gian hai bạn đi từ trường đến sân vận động là $70$ phút.`,
  },
  {
    id: "toan-c1d2-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 1 – Đề 2 · Bài 7",
    prompt: `Từ điểm $M$ nằm ngoài đường tròn $(O; R)$ kẻ $2$ tiếp tuyến $MA, MB$ đến $(O)$ ($A, B$ là các tiếp điểm). Kẻ đường kính $AC$ của $(O)$, $MC$ cắt $(O)$ tại $D$. Gọi $H$ là giao điểm của $AB$ và $MO$.

a) Chứng minh $\\widehat{MDA} = \\widehat{MHA}$, từ đó suy ra tứ giác $MDHA$ nội tiếp.

b) Chứng minh $MD \\cdot MC = MH \\cdot MO$ và $\\widehat{MHD} = \\widehat{DBA}$.

c) Chứng minh $\\widehat{HDB} = 90^\\circ$ và tính theo $R$ diện tích $\\triangle ABD$ trong trường hợp $MA = 2R$.`,
    hint: `a) $\\widehat{MHA} = \\widehat{MDA} = 90^\\circ$. b) $MA^2 = MH \\cdot MO = MD \\cdot MC \\implies \\triangle MHD \\backsim \\triangle MCO$. c) Khi $MA = 2R = AC$, $\\triangle MAC$ vuông cân tại $A$.`,
    solutionImage: "/math/c1-d2-b7-sol.png",
    solution: `**a) Chứng minh $\\widehat{MDA} = \\widehat{MHA}$, từ đó suy ra tứ giác $MDHA$ nội tiếp.**

Ta có $\\begin{cases} MA = MB \\text{ (tính chất 2 tiếp tuyến cắt nhau)} \\\\ OA = OB = R \\end{cases} \\implies MO$ là trung trực của $AB \\implies MO \\perp AB$ tại $H \\implies \\widehat{MHA} = 90^\\circ$.

Ta có $\\widehat{ADC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AC$) $\\implies AD \\perp MC$ tại $D \\implies \\widehat{MDA} = 90^\\circ$.

Ta có $\\widehat{MDA} = \\widehat{MHA} (= 90^\\circ)$.

$\\triangle MHA$ vuông tại $H$ (do $MO \\perp AB$) suy ra $\\triangle MHA$ nội tiếp đường tròn đường kính $MA$. $(1)$

$\\triangle MDA$ vuông tại $D$ (do $AD \\perp MC$) suy ra $\\triangle MDA$ nội tiếp đường tròn đường kính $MA$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $M, D, H, A$ cùng thuộc một đường tròn đường kính $MA$. Suy ra tứ giác $MDHA$ nội tiếp.

**b) Chứng minh $MD \\cdot MC = MH \\cdot MO$ và $\\widehat{MHD} = \\widehat{DBA}$.**

Xét $\\triangle MHA$ và $\\triangle MAO$: $\\begin{cases} \\widehat{OMA}\\text{ (góc chung)} \\\\ \\widehat{MHA} = \\widehat{MAO} = 90^\\circ \\end{cases} \\implies \\triangle MHA \\backsim \\triangle MAO$ (g-g) $\\implies \\dfrac{MH}{MA} = \\dfrac{MA}{MO} \\implies MA^2 = MH \\cdot MO$. $(3)$

Xét $\\triangle MAD$ và $\\triangle MCA$: $\\begin{cases} \\widehat{AMC}\\text{ (góc chung)} \\\\ \\widehat{MDA} = \\widehat{MAC} = 90^\\circ \\end{cases} \\implies \\triangle MAD \\backsim \\triangle MCA$ (g-g) $\\implies \\dfrac{MA}{MC} = \\dfrac{MD}{MA} \\implies MA^2 = MD \\cdot MC$. $(4)$

Từ $(3)$ và $(4)$ suy ra $MD \\cdot MC = MH \\cdot MO$.

Xét $\\triangle MHD$ và $\\triangle MCO$: $\\begin{cases} \\widehat{OMC}\\text{ (góc chung)} \\\\ \\dfrac{MD}{MO} = \\dfrac{MH}{MC} \\end{cases} \\implies \\triangle MHD \\backsim \\triangle MCO$ (c-g-c) $\\implies \\widehat{MHD} = \\widehat{ACD}$.

Xét $(O)$, ta có $\\widehat{ACD} = \\widehat{ABD}$ (hai góc nội tiếp cùng chắn cung $AD$). Suy ra $\\widehat{MHD} = \\widehat{ABD}$.

**c) Chứng minh $\\widehat{HDB} = 90^\\circ$ và tính theo $R$ diện tích $\\triangle ABD$ trong trường hợp $MA = 2R$.**

Ta có $\\widehat{MHD} + \\widehat{BHD} = 90^\\circ$ ($OM \\perp AB$ tại $H$) $\\implies \\widehat{DBA} + \\widehat{BHD} = 90^\\circ$ (vì $\\widehat{MHD} = \\widehat{DBA}$).

Xét $\\triangle HBD$ có $\\widehat{DBA} + \\widehat{BHD} = 90^\\circ \\implies \\widehat{HDB} = 90^\\circ$.

Tính diện tích $\\triangle ABD$ theo $R$:

$\\triangle MAC$ vuông tại $A$ có $MA = AC (= 2R) \\implies \\triangle MAC$ vuông cân tại $A \\implies \\widehat{ACM} = 45^\\circ$.

Xét $(O)$ có $\\widehat{HBD} = \\widehat{ACD} = 45^\\circ$ (hai góc nội tiếp cùng chắn cung $AD$).

Xét $\\triangle HBD$ vuông tại $D$ có $\\widehat{HBD} = 45^\\circ \\implies \\triangle HBD$ vuông cân tại $D$.

Kẻ $DQ \\perp AB$ tại $Q$. Vì $\\triangle HBD$ vuông cân tại $D$ nên đường cao $DQ$ đồng thời là đường trung tuyến ứng với cạnh huyền, suy ra $DQ = \\dfrac{1}{2}HB$.

Xét $\\triangle MAO$ vuông tại $A$: $MO^2 = MA^2 + OA^2 = (2R)^2 + R^2 = 5R^2 \\implies MO = R\\sqrt{5}$.

Ta có $AH \\cdot MO = MA \\cdot AO = 2S_{AMO} \\implies AH = \\dfrac{MA \\cdot AO}{MO} = \\dfrac{2R \\cdot R}{R\\sqrt{5}} = \\dfrac{2R}{\\sqrt{5}}$.

$H$ là trung điểm của $AB$ ($OM$ là trung trực của $AB$) $\\implies HB = AH = \\dfrac{2R}{\\sqrt{5}}$ và $AB = 2AH = \\dfrac{4R}{\\sqrt{5}}$.

$DQ = \\dfrac{1}{2}HB = \\dfrac{1}{2} \\cdot \\dfrac{2R}{\\sqrt{5}} = \\dfrac{R}{\\sqrt{5}}$.

Diện tích $\\triangle ABD$ là:
$$S_{ABD} = \\dfrac{1}{2} \\cdot DQ \\cdot AB = \\dfrac{1}{2} \\cdot \\dfrac{R}{\\sqrt{5}} \\cdot \\dfrac{4R}{\\sqrt{5}} = \\dfrac{2R^2}{5}$$`,
  },

  // ==================== CỤM 1 - ĐỀ 3 ====================
  {
    id: "toan-c1d3-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 1 – Đề 3 · Bài 1",
    prompt: `Cho $(P): y = x^2$.

a) Vẽ đồ thị $(P)$.

b) Tìm các điểm $M$ thuộc $(P)$ có tung độ là $25$.`,
    hint: `Thay $y = 25$ vào $y = x^2$ để tìm $x$.`,
    solutionImage: "/math/c1-d3-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = x^2$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm thuộc $(P)$ có tung độ là $25$ nên $y = 25$.

Ta có phương trình $x^2 = 25 \\iff x^2 - 25 = 0$.

Suy ra $x_1 = 5$, $x_2 = -5$.

Với $x = 5$ suy ra $y = 25$. Với $x = -5$ suy ra $y = 25$.

Vậy tọa độ các điểm cần tìm là $(5; 25)$ và $(-5; 25)$.`,
  },
  {
    id: "toan-c1d3-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 3 · Bài 2",
    prompt: `Cho phương trình $2x^2 - 4x + 1 = 0$.

a) Chứng minh phương trình trên có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, tính giá trị của biểu thức: $A = x_1(x_1 + 2026) + x_2(x_2 + 2027) - x_2$.`,
    hint: `Rút gọn $A = (x_1^2 + x_2^2) + 2026(x_1 + x_2)$.`,
    solution: `**a)** Ta có $2x^2 - 4x + 1 = 0$ ($a = 2; b = -4; c = 1$).

Ta có $\\Delta = b^2 - 4ac = (-4)^2 - 4 \\cdot 2 \\cdot 1 = 16 - 8 = 8 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Vi-ét, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{-4}{2} = 2 \\\\ x_1x_2 = \\dfrac{c}{a} = \\dfrac{1}{2} \\end{cases}$$

Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 2^2 - 2 \\cdot \\dfrac{1}{2} = 3$.

Biến đổi biểu thức $A$:
$$A = x_1^2 + 2026x_1 + x_2^2 + 2027x_2 - x_2$$
$$A = (x_1^2 + x_2^2) + 2026x_1 + 2026x_2$$
$$A = (x_1^2 + x_2^2) + 2026(x_1 + x_2)$$

Thế giá trị: $A = 3 + 2026 \\cdot 2 = 4055$.`,
  },
  {
    id: "toan-c1d3-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 1 – Đề 3 · Bài 3",
    prompt: `Kết quả xếp loại học tập học kì I của học sinh trường THCS A được biểu diễn trong biểu đồ cột kép dưới đây. Nhà trường chọn ra ngẫu nhiên một em học sinh để tham gia làm bài khảo sát năng lực.

a) Trường có bao nhiêu học sinh đạt kết quả học tập tốt ở học kì I?

b) Tính xác suất của các biến cố sau:
- $A$: "Học sinh được chọn có kết quả học tập tốt".
- $B$: "Học sinh được chọn có kết quả học tập từ khá trở lên".`,
    promptImages: ["/math/c1-d3-b3.png"],
    hint: `Cộng số học sinh Tốt của 4 khối: $221 + 215 + 207 + 193$. "Từ khá trở lên" gồm Tốt + Khá.`,
    solution: `**a)** Số học sinh đạt kết quả học tập tốt ở học kì I là:
$$221 + 215 + 207 + 193 = 836\\text{ (học sinh)}$$

**b)** Tìm không gian mẫu:
$$n(\\Omega) = (221 + 305 + 50) + (215 + 292 + 61) + (207 + 275 + 77) + (193 + 318 + 75) = 2304$$

Biến cố $A$: “Học sinh được chọn có kết quả học tập tốt”.

Khả năng thuận lợi $n(A) = 836$.

Xác suất $P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{836}{2304} = \\dfrac{209}{576}$.

Biến cố $B$: “Học sinh được chọn có kết quả học tập từ khá trở lên”.

Số học sinh khá là: $305 + 292 + 275 + 318 = 1190$.

Khả năng thuận lợi $n(B) = 836 + 1190 = 2026$.

Xác suất $P(B) = \\dfrac{n(B)}{n(\\Omega)} = \\dfrac{2026}{2304} = \\dfrac{1013}{1152}$.`,
  },
  {
    id: "toan-c1d3-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 3 · Bài 4",
    prompt: `Anh Tâm có một mảnh vườn hình vuông với diện tích bằng $81\\text{ m}^2$. Anh muốn mở rộng mảnh vườn này thành mảnh vườn hình chữ nhật sao cho các cạnh của hình chữ nhật cách các cạnh của hình vuông tương ứng các khoảng cách là $x; 2x; 3x$ như hình bên, trong đó $x > 0$.

a) Viết biểu thức $S$ biểu thị diện tích của mảnh vườn sau khi mở rộng theo $x$.

b) Biết rằng sau khi mở rộng, diện tích của mảnh vườn tăng thêm $810\\text{ m}^2$. Tìm giá trị của $x$.`,
    promptImages: ["/math/c1-d3-b4.png"],
    hint: `Cạnh hình vuông ban đầu là $\\sqrt{81} = 9$ m. Chiều dài mới là $9 + x + 3x = 9 + 4x$, chiều rộng mới là $9 + x + 2x = 9 + 3x$.`,
    solution: `**a)** Cạnh của mảnh vườn hình vuông ban đầu là $\\sqrt{81} = 9$ (m).

Chiều dài của hình chữ nhật mới là: $9 + x + 3x = 9 + 4x$ (m).

Chiều rộng của hình chữ nhật mới là: $9 + x + 2x = 9 + 3x$ (m).

Diện tích $S$ của mảnh vườn sau khi mở rộng là:
$$S = (9 + 4x)(9 + 3x) = 12x^2 + 63x + 81\\text{ (m}^2)$$

**b)** Diện tích mảnh vườn sau khi tăng thêm là: $81 + 810 = 891\\text{ (m}^2)$.

Ta có phương trình $12x^2 + 63x + 81 = 891 \\iff 12x^2 + 63x - 810 = 0$.

Suy ra $x_1 = 6$ (nhận), $x_2 = -\\dfrac{45}{4}$ (loại vì $x > 0$).

Vậy giá trị của $x$ là $6$.`,
  },
  {
    id: "toan-c1d3-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 3 · Bài 5",
    prompt: `Một viên gạch hình hộp chữ nhật có kích thước dài $20\\text{ cm} \\times 8\\text{ cm} \\times 8\\text{ cm}$. Bên trong có bốn lỗ hình trụ bằng nhau có đường kính đáy là $2,5$ cm.

a) Tính thể tích đất sét để làm một viên gạch (lấy $\\pi = 3,14$).

b) Bác Tư xây nhà mua $10$ thiên gạch ($1$ thiên $= 1\\,000$ viên), giá một viên là $2\\,500$ đồng. Bác Tư đã mua dư $2\\%$ số lượng gạch cần dùng. Tính tổng số tiền Bác Tư mua gạch.`,
    promptImages: ["/math/c1-d3-b5.png"],
    hint: `Thể tích đất sét $= V_{\\text{hộp}} - 4 V_{\\text{trụ}}$. Câu b lưu ý đề hỏi tổng số tiền Bác Tư mua $10$ thiên gạch.`,
    solution: `**a)** Tính thể tích đất sét để làm một viên gạch (lấy $\\pi = 3,14$):

Bán kính đáy của mỗi lỗ hình trụ là: $2,5 : 2 = 1,25$ (cm).

Thể tích của bốn lỗ hình trụ bên trong viên gạch là:
$$V_{\\text{lỗ}} = 4 \\cdot \\pi \\cdot 1,25^2 \\cdot 20 = 125\\pi\\text{ (cm}^3)$$

Thể tích của khối hình hộp chữ nhật là:
$$V_{\\text{hộp}} = 20 \\cdot 8 \\cdot 8 = 1280\\text{ (cm}^3)$$

Thể tích đất sét cần dùng để làm viên gạch là:
$$V = 1280 - 125 \\cdot 3,14 = 887,5\\text{ (cm}^3)$$

Vậy thể tích đất sét để làm một viên gạch là $887,5\\text{ cm}^3$.

**b)** Tính tổng số tiền Bác Tư mua gạch:

Số lượng gạch Bác Tư đã mua là: $10 \\cdot 1000 = 10\\,000$ (viên).

Tổng số tiền Bác Tư phải trả để mua $10$ thiên gạch là:
$$10\\,000 \\cdot 2\\,500 = 25\\,000\\,000\\text{ (đồng)}$$

Vậy tổng số tiền Bác Tư mua gạch là $25\\,000\\,000$ đồng.`,
  },
  {
    id: "toan-c1d3-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 1 – Đề 3 · Bài 6",
    prompt: `Trong một trại nuôi tôm sú con, kỹ sư đang có hai nguồn nước mặn có nồng độ mặn khác nhau. Để có được độ mặn mong muốn kỹ sư đã thử hai tỉ lệ như sau:
- Nếu lấy $200$ ml nguồn nước mặn thứ nhất pha với $300$ ml nguồn nước mặn thứ hai thì được một nguồn nước mặn mới có nồng độ mặn $27\\%$.
- Nếu lấy $300$ ml nguồn nước mặn thứ nhất pha với $200$ ml nguồn nước mặn thứ hai thì được một nguồn nước mặn mới có nồng độ mặn $28\\%$.

a) Hãy tính nồng độ mặn ở mỗi nguồn nước mặn ban đầu.

b) Mỗi hồ nuôi tôm cần $4\\text{ m}^3$ nước nồng độ $28\\%$. Hỏi thể tích nước mỗi nguồn cần dùng là bao nhiêu?`,
    hint: `Tổng lượng muối không đổi khi pha trộn: $200 \\cdot \\dfrac{x}{100} + 300 \\cdot \\dfrac{y}{100} = 500 \\cdot 27\\%$.`,
    solution: `**a)** Gọi $x (\\%)$ là nồng độ mặn của nguồn nước mặn thứ nhất.

Gọi $y (\\%)$ là nồng độ mặn của nguồn nước mặn thứ hai. Điều kiện: $x, y > 0$.

Lượng muối có trong $200$ ml nguồn thứ nhất là $200 \\cdot \\dfrac{x}{100} = 2x$ (ml).

Lượng muối có trong $300$ ml nguồn thứ hai là $300 \\cdot \\dfrac{y}{100} = 3y$ (ml).

Vì pha $200$ ml nguồn một với $300$ ml nguồn hai được $500$ ml dung dịch nồng độ $27\\%$ nên ta có phương trình:
$$2x + 3y = 500 \\cdot \\dfrac{27}{100} \\iff 2x + 3y = 135 \\quad (1)$$

Vì pha $300$ ml nguồn một với $200$ ml nguồn hai được $500$ ml dung dịch nồng độ $28\\%$ nên ta có phương trình:
$$3x + 2y = 500 \\cdot \\dfrac{28}{100} \\iff 3x + 2y = 140 \\quad (2)$$

Từ $(1)$ và $(2)$, ta có hệ phương trình:
$$\\begin{cases} 2x + 3y = 135 \\\\ 3x + 2y = 140 \\end{cases} \\implies \\begin{cases} x = 30 \\\\ y = 25 \\end{cases}$$

Vậy nồng độ mặn nguồn thứ nhất là $30\\%$ và nguồn thứ hai là $25\\%$.

**b)** Gọi $x\\text{ (m}^3)$ là thể tích nước mặn nguồn một cần dùng ($30\\%$).

Gọi $y\\text{ (m}^3)$ là thể tích nước mặn nguồn hai cần dùng ($25\\%$). Điều kiện: $x, y > 0$.

Vì tổng thể tích nước cần cho mỗi hồ là $4\\text{ m}^3$ nên ta có phương trình: $x + y = 4 \\quad (3)$.

Lượng muối có trong dung dịch mới (nồng độ $28\\%$) là $4 \\cdot 28\\% = 1,12\\text{ (m}^3)$.

Vì tổng lượng muối của hai nguồn bằng lượng muối trong hồ nên ta có phương trình: $0,3x + 0,25y = 1,12 \\quad (4)$.

Từ $(3)$ và $(4)$, ta có hệ phương trình:
$$\\begin{cases} x + y = 4 \\\\ 0,3x + 0,25y = 1,12 \\end{cases} \\implies \\begin{cases} x = 2,4 \\\\ y = 1,6 \\end{cases}$$

Vậy thể tích nước nguồn một là $2,4\\text{ m}^3$ và nguồn hai là $1,6\\text{ m}^3$.`,
  },
  {
    id: "toan-c1d3-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 1 – Đề 3 · Bài 7",
    prompt: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp đường tròn $(O; R)$. Hai đường cao $AD, BE$ cắt nhau tại $H$. Gọi $M, N$ là giao điểm của $(O)$ với các tia $BE, AD$.

a) Chứng minh: Tứ giác $ABDE$ nội tiếp và xác định tâm $I$. Suy ra $DE \\parallel MN$.

b) Kẻ đường kính $CK$. Chứng minh tứ giác $AKBH$ là hình bình hành và $H, I, K$ thẳng hàng.

c) Chứng minh: $DE = \\dfrac{1}{2}AB$ khi $\\widehat{BCA} = 60^\\circ$ và tính diện tích hình viên phân cung $DE$ của $(I)$ theo $R$.`,
    hint: `a) $\\widehat{BDE} = \\widehat{BAE} = \\widehat{BMN}$. b) $KA \\parallel BH, KB \\parallel AH$. c) $\\triangle CDE \\backsim \\triangle CAB$ với tỉ số $\\cos 60^\\circ = \\dfrac{1}{2}$; $\\triangle IED$ đều cạnh $\\dfrac{R\\sqrt{3}}{2}$.`,
    solutionImage: "/math/c1-d3-b7-sol.png",
    solution: `**a) Chứng minh tứ giác $ABDE$ nội tiếp và $DE \\parallel MN$.**

$\\triangle AEB$ vuông tại $E$ (vì $BE$ là đường cao) suy ra $\\triangle AEB$ nội tiếp đường tròn đường kính $AB$. $(1)$

$\\triangle ADB$ vuông tại $D$ (vì $AD$ là đường cao) suy ra $\\triangle ADB$ nội tiếp đường tròn đường kính $AB$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $A, B, D, E$ cùng thuộc một đường tròn đường kính $AB$. Suy ra tứ giác $ABDE$ nội tiếp đường tròn có tâm $I$ là trung điểm của $AB$.

Tứ giác $ABDE$ nội tiếp $\\implies \\widehat{BDE} = \\widehat{BAE} = \\dfrac{1}{2}\\text{sđ}\\wideparen{BE}$.

Xét $(O)$, ta có $\\widehat{BMN} = \\widehat{BAN} = \\dfrac{1}{2}\\text{sđ}\\wideparen{BN}$, suy ra $\\widehat{BDE} = \\widehat{BMN}$.

Hai góc này ở vị trí đồng vị, do đó $DE \\parallel MN$.

**b) Chứng minh tứ giác $AKBH$ là hình bình hành và $H, I, K$ thẳng hàng.**

$\\widehat{KAC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $KC$) $\\implies KA \\perp AC$. Mà $HE \\perp AC$ (vì $BE$ là đường cao), suy ra $KA \\parallel BH$.

$\\widehat{KBC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $KC$) $\\implies KB \\perp BC$. Mà $HD \\perp BC$ (vì $AD$ là đường cao), suy ra $KB \\parallel AH$.

Xét tứ giác $AKBH$ có $KA \\parallel BH$ và $KB \\parallel AH$. Suy ra tứ giác $AKBH$ là hình bình hành.

Mà $I$ là trung điểm của $AB$, nên $I$ cũng là trung điểm của $HK$. Vậy ba điểm $H, I, K$ thẳng hàng.

**c) Chứng minh $DE = \\dfrac{1}{2}AB$ và tính diện tích hình viên phân cung $DE$.**

Xét $\\triangle CDE$ và $\\triangle CAB$ có $\\widehat{C}$ là góc chung và $\\widehat{CDE} = \\widehat{CAE}$ (cùng bù với $\\widehat{BDE}$ trong tứ giác nội tiếp $ABDE$) $\\implies \\triangle CDE \\backsim \\triangle CAB$ (g-g).

$\\implies \\dfrac{DE}{AB} = \\dfrac{CD}{CA} = \\cos\\widehat{BCA}$. Với $\\widehat{BCA} = 60^\\circ$, ta có $\\dfrac{DE}{AB} = \\cos 60^\\circ = \\dfrac{1}{2} \\implies DE = \\dfrac{1}{2}AB$.

Tính diện tích hình viên phân:

Vẽ đường kính $AQ$ của đường tròn $(O)$. $\\widehat{ABQ} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AQ$).

Trong $(O)$, $\\widehat{AQB} = \\widehat{ACB} = 60^\\circ$ (cùng chắn cung $AB$).

Xét $\\triangle ABQ$ vuông tại $B$: $AB = AQ \\cdot \\sin\\widehat{AQB} = 2R \\cdot \\sin 60^\\circ = R\\sqrt{3}$.

Suy ra bán kính đường tròn $(I)$ là $R_{(I)} = \\dfrac{AB}{2} = \\dfrac{R\\sqrt{3}}{2}$.

Ta có $ID = IE = DE = \\dfrac{1}{2}AB \\implies \\triangle IED$ đều $\\implies DE = IE = \\dfrac{R\\sqrt{3}}{2}$.

Diện tích hình quạt $IDE$: $S_q = \\dfrac{\\pi \\cdot R_I^2 \\cdot 60}{360} = \\dfrac{\\pi \\cdot \\left(\\frac{R\\sqrt{3}}{2}\\right)^2}{6} = \\dfrac{R^2\\pi}{8}$.

Diện tích $\\triangle IED$: $S_{\\triangle} = \\dfrac{DE^2\\sqrt{3}}{4} = \\dfrac{\\left(\\frac{R\\sqrt{3}}{2}\\right)^2\\sqrt{3}}{4} = \\dfrac{3R^2\\sqrt{3}}{16}$.

Diện tích hình viên phân cung $DE$ là:
$$S = S_q - S_{\\triangle} = \\dfrac{R^2\\pi}{8} - \\dfrac{3R^2\\sqrt{3}}{16}$$`,
  },

  // ==================== CỤM 2 - ĐỀ 1 ====================
  {
    id: "toan-c2d1-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 2 – Đề 1 · Bài 1",
    prompt: `Cho hàm số: $y = \\dfrac{3}{2}x^2$ có đồ thị $(P)$.

a) Vẽ đồ thị $(P)$ trên hệ trục tọa độ.

b) Tìm tọa độ các điểm thuộc $(P)$ có tung độ bằng $24$.`,
    hint: `Thay $y = 24$ vào $y = \\dfrac{3}{2}x^2$ để tìm $x$.`,
    solution: `**a)** Lập bảng giá trị của $(P): y = \\dfrac{3}{2}x^2$:

$$\\begin{array}{|c|c|c|c|c|c|} \\hline x & -2 & -1 & 0 & 1 & 2 \\\\ \\hline y = \\dfrac{3}{2}x^2 & 6 & 1{,}5 & 0 & 1{,}5 & 6 \\\\ \\hline \\end{array}$$

Vẽ đồ thị parabol đi qua các điểm $(-2; 6), (-1; 1{,}5), (0; 0), (1; 1{,}5), (2; 6)$ đối xứng qua trục $Oy$, đỉnh $O(0; 0)$, bề lõm quay lên trên.

**b)** Vì điểm thuộc $(P)$ có tung độ bằng $24$ nên $y = 24$.

Ta có phương trình:
$$\\dfrac{3}{2}x^2 = 24 \\iff x^2 = 16 \\iff x_1 = 4; \\quad x_2 = -4$$

Với $x_1 = 4$ suy ra $y_1 = 24$. Với $x_2 = -4$ suy ra $y_2 = 24$.

Vậy tọa độ các điểm cần tìm là $(4; 24)$ và $(-4; 24)$.`,
  },
  {
    id: "toan-c2d1-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 1 · Bài 2",
    prompt: `Cho phương trình $-3x^2 + 2x + 4 = 0$.

a) Chứng minh phương trình trên có hai nghiệm phân biệt.

b) Không giải phương trình, hãy tính giá trị của biểu thức $A = \\dfrac{2x_1}{x_2} + \\dfrac{2x_2}{x_1}$.`,
    hint: `Quy đồng $A = \\dfrac{2(x_1^2 + x_2^2)}{x_1x_2}$.`,
    solution: `**a)** Xét phương trình $-3x^2 + 2x + 4 = 0$ ($a = -3; b = 2; c = 4$).

Ta có $\\Delta = b^2 - 4ac = 2^2 - 4 \\cdot (-3) \\cdot 4 = 4 + 48 = 52 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{2}{-3} = \\dfrac{2}{3} \\\\ x_1x_2 = \\dfrac{c}{a} = -\\dfrac{4}{3} \\end{cases}$$

Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(\\dfrac{2}{3}\\right)^2 - 2 \\cdot \\left(-\\dfrac{4}{3}\\right) = \\dfrac{4}{9} + \\dfrac{8}{3} = \\dfrac{28}{9}$.

Biến đổi và tính giá trị biểu thức $A$:
$$A = \\dfrac{2x_1}{x_2} + \\dfrac{2x_2}{x_1} = \\dfrac{2(x_1^2 + x_2^2)}{x_1x_2} = \\dfrac{2 \\cdot \\frac{28}{9}}{-\\frac{4}{3}} = \\dfrac{56}{9} \\cdot \\left(-\\dfrac{3}{4}\\right) = -\\dfrac{14}{3}$$

Vậy $A = -\\dfrac{14}{3}$.`,
  },
  {
    id: "toan-c2d1-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 2 – Đề 1 · Bài 3",
    prompt: `Trong một siêu thị tiện lợi có ba khách hàng Phúc, Bình, An đến quầy thu ngân cùng một lúc. Nhân viên thu ngân sẽ chọn lần lượt một khách hàng để thanh toán trước.

a) Có tất cả bao nhiêu kết quả có thể xảy ra? Liệt kê tất cả các kết quả có thể xảy ra của phép thử trên.

b) Tính xác suất của mỗi biến cố sau:
- $A$: "Phúc được thanh toán cuối cùng".
- $B$: "An được thanh toán trước Bình".`,
    hint: `Có $3! = 6$ thứ tự thanh toán của $3$ người.`,
    solution: `**a)** Có tất cả $6$ kết quả có thể xảy ra. Tập hợp không gian mẫu là:
$$\\Omega = \\{\\text{(Phúc, Bình, An); (Phúc, An, Bình); (Bình, Phúc, An); (Bình, An, Phúc); (An, Phúc, Bình); (An, Bình, Phúc)}\\}$$

Suy ra $n(\\Omega) = 6$.

**b)** Xét biến cố $A$: “Phúc được thanh toán cuối cùng”.

Các kết quả thuận lợi cho biến cố $A$ là: (Bình, An, Phúc); (An, Bình, Phúc). Suy ra $n(A) = 2$.

Xác suất của biến cố $A$ là: $P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{2}{6} = \\dfrac{1}{3}$.

Xét biến cố $B$: “An được thanh toán trước Bình”.

Các kết quả thuận lợi cho biến cố $B$ là: (Phúc, An, Bình); (An, Phúc, Bình); (An, Bình, Phúc). Suy ra $n(B) = 3$.

Xác suất của biến cố $B$ là: $P(B) = \\dfrac{n(B)}{n(\\Omega)} = \\dfrac{3}{6} = \\dfrac{1}{2}$.`,
  },
  {
    id: "toan-c2d1-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 1 · Bài 4",
    prompt: `Một trường học xây dựng một sân bóng rổ hình chữ nhật có kích thước như hình vẽ. Theo thiết kế, người ta cũng xây dựng một lối đi dọc theo hai cạnh của sân bóng rổ. Gọi $x$ là bề rộng của cửa vào và cửa ra, đồng thời cũng là chiều rộng của lối đi.

a) Viết biểu thức $S$ biểu diễn theo $x$ diện tích của lối đi.

b) Bạn An đi bộ từ cửa vào đến cửa ra và đi dọc hết các cạnh của lối đi. Hãy tính quãng đường An đã đi, biết diện tích của lối đi theo thiết kế là $129\\text{ m}^2$?`,
    promptImages: ["/math/c2-d1-b4.png"],
    hint: `Lối đi gồm hai dải hình chữ nhật ghép vuông góc nhau dọc theo hai cạnh của sân bóng rổ.`,
    solution: `**a)** Diện tích lối đi gồm $2$ hình chữ nhật và phần góc giao:
$$S = x \\cdot 15 + x \\cdot 28 + x^2 = x^2 + 43x$$

**b)** Theo đề bài, diện tích của lối đi là $129\\text{ m}^2$ nên ta có phương trình:
$$x^2 + 43x = 129 \\iff x^2 + 43x - 129 = 0$$

Giải phương trình được $x = 3$ (nhận vì $x > 0$) hoặc $x = -46$ (loại).

Quãng đường An đi từ cửa vào đến cửa ra dọc theo các cạnh của lối đi là:
$$15 + 3 + 28 = 46\\text{ (m)}$$`,
  },
  {
    id: "toan-c2d1-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 1 · Bài 5",
    prompt: `Cho hình bên là một thúng gạo vun đầy. Thúng có dạng nửa hình cầu với đường kính $50$ cm, phần gạo vun lên có dạng hình nón cao $15$ cm.

a) Tính thể tích phần gạo trong thúng (làm tròn đến hàng phần mười).

b) Nhà Dung dùng lon sữa bò cũ có dạng hình trụ (bán kính đáy là $5$ cm, chiều cao $15$ cm) để đong gạo. Biết mỗi ngày ăn $5$ lon, mỗi lần đong chiếm $90\\%$ thể tích lon. Hỏi lượng gạo trên ăn được nhiều nhất bao nhiêu ngày?`,
    promptImages: ["/math/c2-d1-b5.png"],
    hint: `$V_{\\text{gạo}} = V_{\\text{nửa cầu}} + V_{\\text{nón}} = \\dfrac{2}{3}\\pi R^3 + \\dfrac{1}{3}\\pi R^2 h$.`,
    solution: `**a)** Bán kính của thúng gạo là $50 : 2 = 25$ (cm).

Thể tích phần gạo có dạng nửa hình cầu là:
$$V_1 = \\dfrac{2}{3} \\cdot \\pi \\cdot 25^3 = \\dfrac{31250}{3}\\pi\\text{ (cm}^3)$$

Thể tích phần gạo vun lên có dạng hình nón là:
$$V_2 = \\dfrac{1}{3} \\cdot \\pi \\cdot 25^2 \\cdot 15 = 3125\\pi\\text{ (cm}^3)$$

Thể tích phần gạo trong thúng là:
$$V = V_1 + V_2 = \\dfrac{31250}{3}\\pi + 3125\\pi = \\dfrac{40625}{3}\\pi \\approx 42542,4\\text{ (cm}^3)$$

**b)** Thể tích của lon sữa bò là:
$$V_{\\text{lon}} = \\pi \\cdot 5^2 \\cdot 15 = 375\\pi\\text{ (cm}^3)$$

Thể tích gạo mỗi lần đong là: $375\\pi \\cdot 90\\% = 337,5\\pi\\text{ (cm}^3)$.

Thể tích gạo nhà Dung ăn mỗi ngày là: $337,5\\pi \\cdot 5 = 1687,5\\pi\\text{ (cm}^3)$.

Số ngày lượng gạo trên ăn được là:
$$\\dfrac{40625}{3}\\pi : 1687,5\\pi \\approx 8,02\\text{ (ngày)}$$

Vậy lượng gạo trên ăn được nhiều nhất là $8$ ngày.`,
  },
  {
    id: "toan-c2d1-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 1 · Bài 6",
    prompt: `Lớp 9A chọn ra $\\dfrac{1}{4}$ số nam và $\\dfrac{1}{3}$ số nữ tham gia kéo co. Biết số nam và nữ tham gia bằng nhau và còn lại $20$ học sinh tham gia cổ động. Tìm số học sinh nam và nữ của lớp 9A.`,
    hint: `Gọi $x, y$ là số học sinh nam và nữ của lớp 9A ($x, y \\in \\mathbb{N}^*$).`,
    solution: `Gọi $x$ (học sinh) là số học sinh nam của lớp 9A ($x \\in \\mathbb{N}^*$).

Gọi $y$ (học sinh) là số học sinh nữ của lớp 9A ($y \\in \\mathbb{N}^*$).

Số học sinh nam tham gia kéo co là $\\dfrac{1}{4}x$ (học sinh).

Số học sinh nữ tham gia kéo co là $\\dfrac{1}{3}y$ (học sinh).

Vì số nam và nữ tham gia bằng nhau nên ta có phương trình:
$$\\dfrac{1}{4}x = \\dfrac{1}{3}y \\quad (1)$$

Số học sinh nam và nữ còn lại tham gia cổ động lần lượt là $x - \\dfrac{1}{4}x = \\dfrac{3}{4}x$ và $y - \\dfrac{1}{3}y = \\dfrac{2}{3}y$.

Vì tổng số học sinh cổ động là $20$ nên ta có phương trình:
$$\\dfrac{3}{4}x + \\dfrac{2}{3}y = 20 \\quad (2)$$

Từ $(1)$ và $(2)$ ta có hệ phương trình:
$$\\begin{cases} \\dfrac{1}{4}x - \\dfrac{1}{3}y = 0 \\\\ \\dfrac{3}{4}x + \\dfrac{2}{3}y = 20 \\end{cases} \\implies \\begin{cases} x = 16 \\\\ y = 12 \\end{cases} \\text{ (nhận)}$$

Vậy số học sinh nam của lớp 9A là $16$ và số học sinh nữ là $12$.`,
  },
  {
    id: "toan-c2d1-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 2 – Đề 1 · Bài 7",
    prompt: `Cho tam giác $ABC$ ($AC < AB$) có ba góc nhọn và có ba đường cao $AM, BE, CD$ cắt nhau tại $H$. Gọi $I$ và $O$ lần lượt là trung điểm của $AH$ và $BC$.

a) Chứng minh: tứ giác $ADHE$ nội tiếp đường tròn tâm $I$ đường kính $AH$ và tứ giác $BCED$ nội tiếp đường tròn tâm $O$ đường kính $BC$.

b) Chứng minh: $ID$ là tiếp tuyến của đường tròn $(O)$ đường kính $BC$ và tứ giác $OMED$ nội tiếp.

c) Tính theo $R$ diện tích của tam giác $ABC$, biết $\\widehat{ABC} = 45^\\circ$, $\\widehat{ACB} = 60^\\circ$ và $BC = 2R$.`,
    hint: `b) $\\widehat{IDA} + \\widehat{ODB} = \\widehat{HAM} + \\widehat{ABM} = 90^\\circ \\implies ID \\perp OD$. Tương tự $IE \\perp OE$, nên $I, D, O, M, E$ cùng thuộc đường tròn đường kính $OI$.`,
    solutionImage: "/math/c2-d1-b7-sol.png",
    solution: `**a) Chứng minh: tứ giác $ADHE$ và tứ giác $BCED$ nội tiếp.**

$\\triangle ADH$ vuông tại $D$ (vì $CD$ là đường cao) $\\implies \\triangle ADH$ nội tiếp đường tròn đường kính $AH$. $(1)$

$\\triangle AEH$ vuông tại $E$ (vì $BE$ là đường cao) $\\implies \\triangle AEH$ nội tiếp đường tròn đường kính $AH$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $A, D, H, E$ cùng thuộc đường tròn đường kính $AH$. Suy ra tứ giác $ADHE$ nội tiếp đường tròn tâm $I$ đường kính $AH$.

$\\triangle BDC$ vuông tại $D$ (vì $CD$ là đường cao) $\\implies \\triangle BDC$ nội tiếp đường tròn đường kính $BC$. $(3)$

$\\triangle BEC$ vuông tại $E$ (vì $BE$ là đường cao) $\\implies \\triangle BEC$ nội tiếp đường tròn đường kính $BC$. $(4)$

Từ $(3)$ và $(4)$ suy ra $4$ điểm $B, D, E, C$ cùng thuộc đường tròn đường kính $BC$. Suy ra tứ giác $BCED$ nội tiếp đường tròn tâm $O$ đường kính $BC$.

**b) Chứng minh: $ID$ là tiếp tuyến của đường tròn $(O)$ và tứ giác $OMED$ nội tiếp.**

Xét $\\triangle ADH$ vuông tại $D$ có $DI$ là đường trung tuyến ứng với cạnh huyền $AH \\implies ID = IA = \\dfrac{AH}{2} \\implies \\triangle IAD$ cân tại $I \\implies \\widehat{IAD} = \\widehat{IDA}$.

Xét $\\triangle BDC$ vuông tại $D$ có $DO$ là đường trung tuyến ứng với cạnh huyền $BC \\implies OD = OB = \\dfrac{BC}{2} \\implies \\triangle OBD$ cân tại $O \\implies \\widehat{OBD} = \\widehat{ODB}$.

Mà $\\widehat{IAD} + \\widehat{OBD} = \\widehat{HAM} + \\widehat{ABM} = 90^\\circ$ (vì $\\triangle ABM$ vuông tại $M$).

Suy ra $\\widehat{IDA} + \\widehat{ODB} = 90^\\circ$.

Ta có $\\widehat{IDO} = 180^\\circ - (\\widehat{IDA} + \\widehat{ODB}) = 180^\\circ - 90^\\circ = 90^\\circ \\implies ID \\perp OD$ tại $D$ thuộc đường tròn $(O)$.

Vậy $ID$ là tiếp tuyến của đường tròn $(O)$ đường kính $BC$.

Chứng minh tứ giác $OMED$ nội tiếp:

Xét $\\triangle IDO$ và $\\triangle IEO$: $\\begin{cases} ID = IE = R_{(I)} \\\\ OD = OE = R_{(O)} \\\\ OI\\text{ (cạnh chung)} \\end{cases} \\implies \\triangle IDO = \\triangle IEO$ (c-c-c) $\\implies \\widehat{IDO} = \\widehat{IEO} = 90^\\circ$.

$\\triangle IEO$ vuông tại $E \\implies \\triangle IEO$ nội tiếp đường tròn đường kính $OI$. $(5)$

$\\triangle IDO$ vuông tại $D \\implies \\triangle IDO$ nội tiếp đường tròn đường kính $OI$. $(6)$

$\\triangle IMO$ vuông tại $M \\implies \\triangle IMO$ nội tiếp đường tròn đường kính $OI$. $(7)$

Từ $(5), (6), (7)$ suy ra $5$ điểm $I, D, O, M, E$ cùng thuộc đường tròn đường kính $OI$. Suy ra tứ giác $OMED$ nội tiếp.

**c) Tính diện tích của tam giác $ABC$.**

$\\triangle ABM$ vuông tại $M$ có $\\tan\\widehat{ABC} = \\dfrac{AM}{BM} \\implies BM = \\dfrac{AM}{\\tan 45^\\circ}$.

$\\triangle ACM$ vuông tại $M$ có $\\tan\\widehat{ACB} = \\dfrac{AM}{CM} \\implies CM = \\dfrac{AM}{\\tan 60^\\circ}$.

Suy ra $BM + CM = \\dfrac{AM}{\\tan 45^\\circ} + \\dfrac{AM}{\\tan 60^\\circ} \\iff 2R = AM\\left(1 + \\dfrac{1}{\\sqrt{3}}\\right) = AM \\cdot \\dfrac{\\sqrt{3} + 1}{\\sqrt{3}}$.

$$\\implies AM = \\dfrac{2R\\sqrt{3}}{\\sqrt{3} + 1} = R\\sqrt{3}(\\sqrt{3} - 1)$$

Diện tích tam giác $ABC$ là:
$$S = \\dfrac{1}{2}BC \\cdot AM = \\dfrac{1}{2} \\cdot 2R \\cdot R(3 - \\sqrt{3}) = R^2(3 - \\sqrt{3})$$

Vậy $S = R^2(3 - \\sqrt{3})$.`,
  },

  // ==================== CỤM 2 - ĐỀ 2 ====================
  {
    id: "toan-c2d2-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 2 – Đề 2 · Bài 1",
    prompt: `Cho $(P): y = \\dfrac{1}{2}x^2$.

a) Vẽ đồ thị $(P)$.

b) Tìm điểm $M$ thuộc $(P)$ có tung độ gấp đôi hoành độ và khác gốc tọa độ.`,
    hint: `Thay $y = 2x$ vào $y = \\dfrac{1}{2}x^2$.`,
    solutionImage: "/math/c2-d2-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = \\dfrac{1}{2}x^2$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Tìm điểm $M$:

Vì tung độ gấp đôi hoành độ nên $y = 2x$.

Ta có phương trình $\\dfrac{1}{2}x^2 = 2x \\iff \\dfrac{1}{2}x^2 - 2x = 0$.

Suy ra $x = 0$ hoặc $x = 4$.

Với $x = 0 \\implies y = 0$. Với $x = 4 \\implies y = 8$.

Vì điểm $M$ khác gốc tọa độ nên tọa độ điểm cần tìm là $(4; 8)$.`,
  },
  {
    id: "toan-c2d2-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 2 · Bài 2",
    prompt: `Cho phương trình: $2x^2 - 8x - 3 = 0$.

a) Chứng minh: phương trình trên có hai nghiệm phân biệt.

b) Không giải phương trình, tính giá trị biểu thức $A = x_1(x_1 - 2) + x_2(x_2 - 2)$.`,
    hint: `Khai triển $A = (x_1^2 + x_2^2) - 2(x_1 + x_2)$.`,
    solution: `**a)** Chứng minh phương trình có hai nghiệm phân biệt:

Ta có $2x^2 - 8x - 3 = 0$ ($a = 2; b = -8; c = -3$).

Ta có $\\Delta = b^2 - 4ac = (-8)^2 - 4 \\cdot 2 \\cdot (-3) = 64 + 24 = 88 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Tính giá trị biểu thức $A$:

Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{-8}{2} = 4 \\\\ x_1x_2 = \\dfrac{c}{a} = -\\dfrac{3}{2} \\end{cases}$$

Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 4^2 - 2 \\cdot \\left(-\\dfrac{3}{2}\\right) = 19$.

Biến đổi biểu thức $A$:
$$A = x_1^2 - 2x_1 + x_2^2 - 2x_2 = (x_1^2 + x_2^2) - 2(x_1 + x_2) = 19 - 2 \\cdot 4 = 11$$

Vậy giá trị của biểu thức $A$ là $11$.`,
  },
  {
    id: "toan-c2d2-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 2 – Đề 2 · Bài 3",
    prompt: `Cho biểu đồ đoạn thẳng biểu diễn số lượng máy tính để bàn và máy tính xách tay được bán ra trong $6$ tháng đầu năm của một công ty $X$ (đơn vị: máy).

a) Trong $6$ tháng đầu năm, tháng nào có sự chênh lệch giữa số lượng máy tính xách tay và máy tính để bàn được bán ra là ít nhất?

b) Chọn ngẫu nhiên $1$ tháng trong $6$ tháng đầu năm, tính xác suất của các biến cố sau:
- $A$: "Tháng được chọn có số lượng máy tính để bàn mà công ty bán được không quá $30$ máy".
- $B$: "Tháng được chọn có sự chênh lệch số lượng giữa $2$ loại máy bán ra không quá $20$ máy".`,
    promptImages: ["/math/c2-d2-b3.png"],
    hint: `Tính $|\\text{Để bàn} - \\text{Xách tay}|$ qua từng tháng Một đến Sáu.`,
    solution: `**a)** Sự chênh lệch số lượng máy tính giữa $2$ loại trong $6$ tháng là:
- Tháng Một: $|80 - 30| = 50$ (máy).
- Tháng Hai: $|41 - 21| = 20$ (máy).
- Tháng Ba: $|38 - 23| = 15$ (máy).
- Tháng Bốn: $|50 - 20| = 30$ (máy).
- Tháng Năm: $|43 - 14| = 29$ (máy).
- Tháng Sáu: $|59 - 7| = 52$ (máy).

Vậy tháng có sự chênh lệch giữa số lượng máy tính xách tay và máy tính để bàn ít nhất là tháng Ba.

**b)** Tính xác suất:

Liệt kê các tháng: tháng Một, tháng Hai, tháng Ba, tháng Bốn, tháng Năm, tháng Sáu. Suy ra $n(\\Omega) = 6$.

Đối với biến cố $A$: “Tháng được chọn có số lượng máy tính để bàn không quá $30$ máy”.

Các tháng thỏa điều kiện là: tháng Ba ($23$ máy), tháng Bốn ($20$ máy), tháng Năm ($14$ máy), tháng Sáu ($7$ máy). Suy ra $n(A) = 4$.

Xác suất $P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{4}{6} = \\dfrac{2}{3}$.

Đối với biến cố $B$: “Tháng được chọn có sự chênh lệch số lượng giữa $2$ loại máy không quá $20$ máy”.

Các tháng thỏa điều kiện là: tháng Hai (chênh lệch $20$), tháng Ba (chênh lệch $15$). Suy ra $n(B) = 2$.

Xác suất $P(B) = \\dfrac{n(B)}{n(\\Omega)} = \\dfrac{2}{6} = \\dfrac{1}{3}$.`,
  },
  {
    id: "toan-c2d2-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 2 · Bài 4",
    prompt: `Tại một giao lộ, có một vòng xuyến được thiết kế gồm hình tròn có bán kính là $a$ (mét) được trồng hoa hồng và hình vành khuyên có độ rộng là $a - 1$ (mét) bao quanh hình tròn đó. Phần đất hình vành khuyên được trồng hoa cúc.

a) Viết biểu thức $M$ theo biến $a$ biểu diễn diện tích phần đất trồng hoa cúc.

b) Biết rằng diện tích phần đất trồng hoa hồng bằng với diện tích phần đất trồng hoa cúc và $a > 1$. Tính giá trị của $a$ (làm tròn kết quả đến hàng phần mười).`,
    promptImages: ["/math/c2-d2-b4.png"],
    hint: `Bán kính vòng ngoài là $R = a + (a - 1) = 2a - 1$.`,
    solution: `**a)** Viết biểu thức $M$ theo biến $a$ biểu diễn diện tích phần đất trồng hoa cúc:

Bán kính hình tròn trồng hoa hồng là $a$ (mét).

Bán kính vòng ngoài của hình vành khuyên (bao gồm cả phần hoa hồng và hoa cúc) là:
$$R = a + (a - 1) = 2a - 1\\text{ (mét)}$$

Diện tích hình tròn lớn (vòng ngoài) là: $S_{\\text{ngoài}} = \\pi(2a - 1)^2\\text{ (m}^2)$.

Diện tích hình tròn nhỏ (phần trồng hoa hồng) là: $S_{\\text{hồng}} = \\pi a^2\\text{ (m}^2)$.

Diện tích phần đất trồng hoa cúc là:
$$M = S_{\\text{ngoài}} - S_{\\text{hồng}} = \\pi(2a - 1)^2 - \\pi a^2 = \\pi(4a^2 - 4a + 1 - a^2) = \\pi(3a^2 - 4a + 1)\\text{ (m}^2)$$

**b)** Tính giá trị của $a$:

Theo đề bài, diện tích hoa hồng bằng diện tích hoa cúc nên ta có phương trình:
$$\\pi a^2 = \\pi(3a^2 - 4a + 1) \\iff a^2 = 3a^2 - 4a + 1 \\iff 2a^2 - 4a + 1 = 0$$

Suy ra $a_1 = \\dfrac{2 + \\sqrt{2}}{2}$ hoặc $a_2 = \\dfrac{2 - \\sqrt{2}}{2}$.

Vì $a > 1$ nên ta nhận $a = \\dfrac{2 + \\sqrt{2}}{2} \\approx 1,7$.

Giá trị của $a$ làm tròn đến hàng phần mười là $1,7$ (mét).`,
  },
  {
    id: "toan-c2d2-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 2 · Bài 5",
    prompt: `Gạch chống nóng $6$ lỗ còn được gọi là gạch Tuynel, có dạng hình hộp chữ nhật với kích thước $195\\text{ mm} \\times 135\\text{ mm} \\times 90\\text{ mm}$. Mỗi viên gạch có $6$ lỗ rỗng, mỗi lỗ rỗng này có dạng hình trụ với đường kính đáy $28$ mm.

a) Lấy $\\pi = 3,14$. Hãy tính thể tích nguyên vật liệu để làm nên một viên gạch trên (bỏ qua các rãnh gân của viên gạch).

b) Một khối đất nung dạng hình hộp chữ nhật với kích thước $2,1\\text{ m} \\times 1,5\\text{ m} \\times 1,5\\text{ m}$. Người ta dùng khối đất đó để làm gạch. Hỏi cần bao nhiêu khối đất như trên (lấy số nguyên) để làm ra $10\\,000$ viên gạch biết hao hụt đất nung trong quá trình làm gạch là $10\\%$.`,
    promptImages: ["/math/c2-d2-b5.png"],
    hint: `Đổi đơn vị cẩn thận từ $\\text{mm}^3$ sang $\\text{m}^3$ ($1\\text{ m}^3 = 10^9\\text{ mm}^3$).`,
    solution: `**a)** Tính thể tích nguyên vật liệu để làm một viên gạch:

Thể tích khối hình hộp chữ nhật bên ngoài là:
$$V_{\\text{hộp}} = 195 \\cdot 135 \\cdot 90 = 2\\,369\\,250\\text{ (mm}^3)$$

Bán kính mỗi lỗ rỗng hình trụ là: $r = 28 : 2 = 14$ (mm).

Thể tích của $6$ lỗ rỗng hình trụ (với chiều cao $h = 195$ mm) là:
$$V_{\\text{lỗ}} = 6 \\cdot \\pi \\cdot r^2 \\cdot h = 6 \\cdot 3,14 \\cdot 14^2 \\cdot 195 = 719\\,740,8\\text{ (mm}^3)$$

Thể tích nguyên vật liệu để làm một viên gạch là:
$$V = V_{\\text{hộp}} - V_{\\text{lỗ}} = 2\\,369\\,250 - 719\\,740,8 = 1\\,649\\,509,2\\text{ (mm}^3)$$

**b)** Tính số khối đất nung cần dùng:

Tổng thể tích nguyên vật liệu cần cho $10\\,000$ viên gạch là:
$$V_{10000} = 10\\,000 \\cdot 1\\,649\\,509,2 = 16\\,495\\,092\\,000\\text{ (mm}^3) = 16,495092\\text{ (m}^3)$$

Vì hao hụt đất nung là $10\\%$, nên lượng đất thực tế cần là:
$$V_{\\text{cần}} = 16,495092 : 90\\% = 16,495092 : 0,9 = 18,32788\\text{ (m}^3)$$

Thể tích một khối đất nung hình hộp chữ nhật là:
$$V_k = 2,1 \\cdot 1,5 \\cdot 1,5 = 4,725\\text{ (m}^3)$$

Số khối đất nung cần chuẩn bị là:
$$n = 18,32788 : 4,725 \\approx 3,88\\text{ (khối)}$$

Vì số khối đất là số nguyên nên cần $4$ khối đất nung.`,
  },
  {
    id: "toan-c2d2-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 2 · Bài 6",
    prompt: `Một hôm hai bố con đang đi dạo trong dãy phố có $6$ căn nhà liên tiếp nằm cùng một phía phải của con đường, được đánh số địa chỉ là các số chẵn liên tiếp. Tìm thương và số dư khi lấy số địa chỉ nhà cuối dãy chia cho số địa chỉ nhà đầu dãy thì em bé có đáp án thương là $2$ và số dư cũng là $2$. Biết rằng em bé đã có câu trả lời chính xác. Hãy cho biết số địa chỉ từng căn nhà ở dãy phố đó?`,
    promptImages: ["/math/c2-d2-b6.png"],
    hint: `$6$ số chẵn liên tiếp cách đều nhau $2$ đơn vị nên hiệu số cuối và số đầu là $5 \\cdot 2 = 10$.`,
    solution: `Gọi $x$ là số địa chỉ nhà đầu dãy, $y$ là số địa chỉ nhà cuối dãy ($x, y \\in \\mathbb{N}^*$, $x, y$ là số chẵn).

Vì dãy phố có $6$ căn nhà liên tiếp được đánh số chẵn liên tiếp nên hiệu giữa số nhà cuối và số nhà đầu là:
$$(6 - 1) \\cdot 2 = 10$$

Ta có phương trình $(1)$: $y - x = 10$.

Vì lấy số địa chỉ nhà cuối chia cho số địa chỉ nhà đầu được thương là $2$ và số dư là $2$ nên ta có phương trình $(2)$: $y = 2x + 2$.

Ta có hệ phương trình:
$$\\begin{cases} y - x = 10 \\\\ y = 2x + 2 \\end{cases}$$

Suy ra $\\begin{cases} x = 8 \\\\ y = 18 \\end{cases}$ (nhận).

Vậy số địa chỉ nhà đầu tiên là $8$, nhà cuối cùng là $18$.

Các số địa chỉ nhà ở dãy phố đó lần lượt là: $8, 10, 12, 14, 16, 18$.`,
  },
  {
    id: "toan-c2d2-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 2 – Đề 2 · Bài 7",
    prompt: `Cho đường tròn $(O)$ có đường kính $BC$. Trên nửa đường tròn $(O)$, lấy hai điểm $A$ và $D$ (sao cho số đo cung $BA$ nhỏ hơn số đo cung $BD$). Tia $BA$ và $CD$ cắt nhau tại $S$, đoạn thẳng $AC$ cắt $BD$ tại $H$. Gọi $I$ là trung điểm của $SH$.

a) Tính số đo $\\widehat{BAC}$ và chứng minh tứ giác $SAHD$ nội tiếp.

b) Tia $SH$ cắt $BC$ tại $M$. Chứng minh: $\\widehat{IAH} = \\widehat{MDC}$.

c) Trong trường hợp $\\widehat{BSC} = 60^\\circ$ và $BC = 6$ cm. Tính độ dài $AD$ và bán kính đường tròn ngoại tiếp $\\triangle SAD$.`,
    hint: `b) $\\widehat{IAH} = \\widehat{IHA} = \\widehat{MHC} = \\widehat{MDC}$ (tứ giác $DMCH$ nội tiếp). c) $\\triangle SAD \\backsim \\triangle SCB$ tỉ số $\\cos 60^\\circ$; $\\widehat{AID} = 2\\widehat{BSC} = 120^\\circ$.`,
    solutionImage: "/math/c2-d2-b7-sol.png",
    solution: `**a) Tính số đo $\\widehat{BAC}$ và chứng minh tứ giác $SAHD$ nội tiếp.**

Ta có $\\widehat{BAC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $BC$).

$\\widehat{BDC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $BC$).

Xét $\\triangle SAH$ vuông tại $A \\implies \\triangle SAH$ nội tiếp đường tròn đường kính $SH$. $(1)$

Xét $\\triangle SDH$ vuông tại $D \\implies \\triangle SDH$ nội tiếp đường tròn đường kính $SH$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $S, A, H, D$ cùng thuộc một đường tròn đường kính $SH$. Vậy tứ giác $SAHD$ nội tiếp.

**b) Chứng minh: $\\widehat{IAH} = \\widehat{MDC}$.**

Vì tứ giác $SAHD$ nội tiếp đường tròn đường kính $SH$ có tâm là trung điểm $I$.

Suy ra $IA = IH = R_{(I)}$, do đó $\\triangle IAH$ cân tại $I \\implies \\widehat{IAH} = \\widehat{IHA}$.

Mà $\\widehat{IHA} = \\widehat{MHC}$ (hai góc đối đỉnh).

Trong $\\triangle SBC$, $AC$ và $BD$ là hai đường cao cắt nhau tại $H$ nên $H$ là trực tâm $\\implies SM \\perp BC$ tại $M$, do đó $\\triangle MHC$ vuông tại $M$.

Xét tứ giác $DMCH$:
- $\\triangle HDC$ vuông tại $D$ nên $\\triangle HDC$ nội tiếp đường tròn đường kính $HC$. $(3)$
- $\\triangle HMC$ vuông tại $M$ nên $\\triangle HMC$ nội tiếp đường tròn đường kính $HC$. $(4)$

Suy ra $D, M, C, H$ thuộc đường tròn đường kính $HC \\implies \\widehat{MDC} = \\widehat{MHC}$ (hai góc nội tiếp cùng chắn cung $MC$).

Mà $\\widehat{IAH} = \\widehat{MHC}$ (chứng minh trên). Vậy $\\widehat{IAH} = \\widehat{MDC}$.

**c) Tính độ dài $AD$ và bán kính đường tròn ngoại tiếp $\\triangle SAD$.**

Xét $\\triangle SAD$ và $\\triangle SCB$ có: $\\widehat{BSC}$ là góc chung và $\\widehat{SAD} = \\widehat{SCD}$ (cùng bù $\\widehat{BAD}$, tứ giác $ABCD$ nội tiếp) $\\implies \\triangle SAD \\backsim \\triangle SCB$ (g-g).

$\\implies \\dfrac{AD}{CB} = \\dfrac{SA}{SC} = \\cos\\widehat{BSC} \\implies AD = BC \\cdot \\cos 60^\\circ = 6 \\cdot \\dfrac{1}{2} = 3$ cm.

Xét đường tròn $(I)$: $\\widehat{AID} = 2\\widehat{BSC} = 2 \\cdot 60^\\circ = 120^\\circ$ (góc nội tiếp và góc ở tâm cùng chắn cung $AD$).

Vẽ $IQ \\perp AD$ tại $Q$. $\\triangle AID$ cân tại $I$ ($IA = ID = R_{(I)}$) nên $IQ$ là đường cao cũng là phân giác, trung tuyến.

Suy ra $\\widehat{DIQ} = \\dfrac{1}{2}\\widehat{AID} = 60^\\circ$. Ta có $Q$ là trung điểm $AD$ nên $QD = \\dfrac{1}{2}AD = \\dfrac{3}{2} = 1,5$ cm.

$\\triangle IQD$ vuông tại $Q$: $\\sin\\widehat{DIQ} = \\dfrac{QD}{ID} \\implies ID = \\dfrac{1,5}{\\sin 60^\\circ} = \\sqrt{3}$ cm.`,
  },

  // ==================== CỤM 2 - ĐỀ 3 ====================
  {
    id: "toan-c2d3-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 2 – Đề 3 · Bài 1",
    prompt: `Cho hàm số $y = -\\dfrac{1}{2}x^2$ $(P)$.

a) Vẽ đồ thị $(P)$ của hàm số trên.

b) Tìm những điểm $A$ thuộc $(P)$ sao cho tung độ bằng $-\\dfrac{1}{2}$.`,
    hint: `Thay $y = -\\dfrac{1}{2}$ vào $y = -\\dfrac{1}{2}x^2$.`,
    solutionImage: "/math/c2-d3-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = -\\dfrac{1}{2}x^2$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm $A$ có tung độ bằng $-\\dfrac{1}{2}$ nên $y = -\\dfrac{1}{2}$.

Ta có phương trình:
$$-\\dfrac{1}{2}x^2 = -\\dfrac{1}{2} \\iff \\dfrac{1}{2}x^2 - \\dfrac{1}{2} = 0 \\iff x_1 = 1; \\quad x_2 = -1$$

Với $x_1 = 1 \\implies y_1 = -\\dfrac{1}{2}$. Với $x_2 = -1 \\implies y_2 = -\\dfrac{1}{2}$.

Vậy tọa độ các điểm cần tìm là $\\left(1; -\\dfrac{1}{2}\\right)$ và $\\left(-1; -\\dfrac{1}{2}\\right)$.`,
  },
  {
    id: "toan-c2d3-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 3 · Bài 2",
    prompt: `Cho phương trình $3x^2 - 2x - 5 = 0$.

a) Chứng tỏ phương trình có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, hãy tính giá trị của biểu thức: $M = x_1(x_1 - 1) + x_2(x_2 - 1)$.`,
    hint: `Khai triển $M = (x_1^2 + x_2^2) - (x_1 + x_2)$.`,
    solution: `**a)** Ta có phương trình $3x^2 - 2x - 5 = 0$. Hệ số $a = 3; b = -2; c = -5$.

Ta có $\\Delta = b^2 - 4ac = (-2)^2 - 4 \\cdot 3 \\cdot (-5) = 4 + 60 = 64 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = \\dfrac{2}{3} \\\\ x_1x_2 = \\dfrac{c}{a} = -\\dfrac{5}{3} \\end{cases}$$

Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(\\dfrac{2}{3}\\right)^2 - 2 \\cdot \\left(-\\dfrac{5}{3}\\right) = \\dfrac{34}{9}$.

$$M = x_1^2 - x_1 + x_2^2 - x_2 = (x_1^2 + x_2^2) - (x_1 + x_2) = \\dfrac{34}{9} - \\dfrac{2}{3} = \\dfrac{28}{9}$$`,
  },
  {
    id: "toan-c2d3-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 2 – Đề 3 · Bài 3",
    prompt: `Một hộp kín chứa $5$ loại thẻ có ghi tên lần lượt là $5$ từ **THÀNH**, **PHỐ**, **HỒ**, **CHÍ**, **MINH** với số lượng tương ứng theo biểu đồ bên dưới. Sau khi trộn đều tất cả các thẻ thì một học sinh rút ngẫu nhiên $1$ tấm thẻ trong hộp đó.

a) Trong hộp có bao nhiêu thẻ loại tên ngắn (tên thẻ chứa không quá $3$ chữ cái)?

b) Tính xác suất của biến cố $A$: "học sinh rút được loại thẻ không phải tên ngắn".`,
    promptImages: ["/math/c2-d3-b3.png"],
    hint: `Tên ngắn (không quá $3$ chữ cái) gồm PHỐ ($3$), HỒ ($2$), CHÍ ($3$).`,
    solution: `**a)** Dựa vào biểu đồ, số lượng từng loại thẻ là: THÀNH: $5$; PHỐ: $4$; HỒ: $7$; CHÍ: $2$; MINH: $5$.

Tổng số thẻ trong hộp là: $n(\\Omega) = 5 + 4 + 7 + 2 + 5 = 23$ (thẻ).

Các loại thẻ tên ngắn (không quá $3$ chữ cái) gồm: PHỐ ($3$ chữ), HỒ ($2$ chữ), CHÍ ($3$ chữ).

Số lượng thẻ tên ngắn là: $4 + 7 + 2 = 13$ (thẻ).

Vậy có $13$ thẻ loại tên ngắn.

**b)** Gọi biến cố $A$: “Học sinh rút được loại thẻ không phải tên ngắn”.

Các loại thẻ không phải tên ngắn (nhiều hơn $3$ chữ cái) gồm: THÀNH ($5$ chữ), MINH ($4$ chữ).

Số kết quả thuận lợi cho biến cố $A$ là: $n(A) = 5 + 5 = 10$.

Xác suất của biến cố $A$ là:
$$P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{10}{23}$$`,
  },
  {
    id: "toan-c2d3-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 3 · Bài 4",
    prompt: `Một khu đất hình chữ nhật có chiều rộng $35$ m được chia ra làm hai khu vườn nhỏ để trồng rau. Xung quanh hai khu vườn rau người ta làm lối đi. Lối đi giữa hai vườn rau rộng $1,5$ m và các lối đi vườn rau còn lại rộng $0,5$ m. Khu vườn rau thứ hai có chiều dài ít hơn khu vườn rau thứ nhất là $15$ m. Gọi $x$ (m) là chiều dài của khu vườn rau thứ nhất.

a) Viết biểu thức biểu diễn theo $x$ tổng diện tích trồng rau của hai khu vườn.

b) Tìm diện tích hai khu trồng rau. Biết rằng diện tích khu đất lớn hơn diện tích trồng rau là $162,5\\text{ m}^2$.`,
    promptImages: ["/math/c2-d3-b4.png"],
    hint: `Chiều rộng mỗi vườn rau là $35 - 0,5 - 0,5 = 34$ m. Chiều dài khu đất lớn là $0,5 + x + 1,5 + (x - 15) + 0,5$.`,
    solution: `**a)** Chiều rộng của các khu vườn rau là: $35 - 0,5 - 0,5 = 34$ (m).

Diện tích khu vườn rau thứ nhất là: $34x\\text{ (m}^2)$.

Chiều dài khu vườn rau thứ hai là: $x - 15$ (m).

Diện tích khu vườn rau thứ hai là: $34(x - 15)\\text{ (m}^2)$.

Tổng diện tích trồng rau của hai khu vườn là:
$$S = 34x + 34(x - 15) = 34x + 34x - 510 = 68x - 510\\text{ (m}^2)$$

**b)** Chiều dài tổng cộng của khu đất lớn (bao gồm lối đi) là:
$$0,5 + x + 1,5 + (x - 15) + 0,5 = 2x - 12,5\\text{ (m)}$$

Diện tích của cả khu đất lớn là: $35(2x - 12,5) = 70x - 437,5\\text{ (m}^2)$.

Vì diện tích khu đất lớn hơn diện tích trồng rau là $162,5\\text{ m}^2$ nên ta có phương trình:
$$(70x - 437,5) - (68x - 510) = 162,5$$
$$70x - 437,5 - 68x + 510 = 162,5$$
$$2x = 90 \\iff x = 45\\text{ (nhận)}$$

Vậy tổng diện tích hai khu trồng rau là:
$$S = 68 \\cdot 45 - 510 = 2550\\text{ m}^2$$`,
  },
  {
    id: "toan-c2d3-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 3 · Bài 5",
    prompt: `Một bồn nước hình trụ có đường kính đáy là $1,4$ m và cao $3,25$ m. Người ta đổ nước vào trong bồn sao cho chiều cao của nước bằng đúng một nửa chiều cao của bồn và tiếp tục đặt vào trong bồn một phao nước có dạng hình cầu bằng kim loại không thấm nước có bán kính $30$ cm và chìm hoàn toàn vào trong nước.

a) Tính thể tích nước có trong bồn (kết quả làm tròn đến hàng phần mười).

b) Sau đó người ta tiếp tục bơm thêm nước vào bồn bằng một vòi có công suất chảy là $0,0024\\text{ m}^3/\\text{giây}$. Hỏi sau bao nhiêu phút thì bồn đầy nước (kết quả làm tròn đến hàng đơn vị)? Biết $V_{\\text{trụ}} = \\pi r^2 h$, $V_{\\text{cầu}} = \\dfrac{4}{3}\\pi R^3$.`,
    hint: `Đổi $30\\text{ cm} = 0,3\\text{ m}$. Thể tích nước ban đầu bằng nửa thể tích bồn trừ đi thể tích phao.`,
    solution: `**a)** Bán kính đáy bồn nước là $R = 1,4 : 2 = 0,7$ (m).

Đổi bán kính phao $r = 30\\text{ cm} = 0,3\\text{ m}$.

Thể tích của phần hình trụ chứa nước và phao (chiều cao bằng nửa chiều cao bồn) là:
$$V_1 = \\pi R^2 \\cdot \\dfrac{h}{2} = \\pi \\cdot 0,7^2 \\cdot \\dfrac{3,25}{2} = 0,79625\\pi\\text{ (m}^3)$$

Thể tích của phao hình cầu là:
$$V_{\\text{phao}} = \\dfrac{4}{3}\\pi r^3 = \\dfrac{4}{3}\\pi \\cdot 0,3^3 = 0,036\\pi\\text{ (m}^3)$$

Thể tích nước có trong bồn là:
$$V_{\\text{nước}} = V_1 - V_{\\text{phao}} = 0,79625\\pi - 0,036\\pi = 0,76025\\pi \\approx 2,4\\text{ (m}^3)$$

Vậy thể tích nước trong bồn khoảng $2,4\\text{ m}^3$.

**b)** Thể tích phần không gian còn trống trong bồn (cần bơm thêm nước để đầy) chính bằng một nửa thể tích bồn (vì mực nước hiện tại đang ở một nửa bồn và phao đã nằm chìm bên trong phần nước cũ):
$$V_{\\text{trống}} = \\pi R^2 \\cdot \\dfrac{h}{2} = 0,79625\\pi\\text{ (m}^3)$$

Thời gian để bơm đầy nước là:
$$t = \\dfrac{V_{\\text{trống}}}{0,0024} = \\dfrac{0,79625\\pi}{0,0024} \\approx 1042,29\\text{ (giây)}$$

Đổi sang phút: $1042,29 : 60 \\approx 17,37$ (phút), làm tròn đến hàng đơn vị được $17$ phút.

Vậy sau khoảng $17$ phút thì bồn đầy nước.`,
  },
  {
    id: "toan-c2d3-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 2 – Đề 3 · Bài 6",
    prompt: `Anh Bình là công nhân của khu chế xuất công nghiệp. Trong tháng 5 vừa qua quản lí lao động phân xưởng kiểm tra quẹt thẻ cho biết anh Bình đã làm tổng cộng $212$ giờ trong đó có giờ làm theo định mức qui định và giờ làm thêm ngoài giờ. Trong định mức mỗi giờ anh Bình được trả công $38\\,000$ đồng, với mỗi giờ làm thêm được trả $150\\%$ của tiền công làm một giờ trong định mức. Như vậy trong tháng 5, anh Bình được lãnh tổng cộng số tiền là $8\\,436\\,000$ đồng. Tính xem anh Bình đã làm thêm bao nhiêu giờ ngoài định mức trong tháng 5?`,
    hint: `Tiền công mỗi giờ làm thêm là $38\\,000 \\cdot 150\\% = 57\\,000$ đồng.`,
    solution: `Gọi $x$ (giờ) là số giờ làm trong định mức, $y$ (giờ) là số giờ làm thêm ngoài định mức ($0 < x, y < 212$).

Vì tổng số giờ làm việc là $212$ giờ nên ta có phương trình:
$$x + y = 212 \\quad (1)$$

Tiền công cho mỗi giờ làm thêm là: $38\\,000 \\cdot 150\\% = 57\\,000$ (đồng).

Tổng số tiền lương anh Bình nhận được là $8\\,436\\,000$ đồng nên ta có phương trình:
$$38\\,000x + 57\\,000y = 8\\,436\\,000 \\quad (2)$$

Từ $(1)$ và $(2)$ ta có hệ phương trình:
$$\\begin{cases} x + y = 212 \\\\ 38\\,000x + 57\\,000y = 8\\,436\\,000 \\end{cases} \\implies \\begin{cases} x = 192 \\\\ y = 20 \\end{cases} \\text{ (nhận)}$$

Vậy anh Bình đã làm thêm $20$ giờ ngoài định mức.`,
  },
  {
    id: "toan-c2d3-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 2 – Đề 3 · Bài 7",
    prompt: `Cho $\\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O; R)$. Hai đường cao $AD, BE$ cắt nhau tại $H$. Tia $BE, AD$ cắt $(O)$ tại $M, N$.

a) Chứng minh tứ giác $ABDE$ nội tiếp. Xác định tâm $I$. Chứng minh $DE \\parallel MN$.

b) Kẻ đường kính $CK$. Chứng minh $AKBH$ là hình bình hành và $H, I, K$ thẳng hàng.

c) Khi $\\widehat{BCA} = 60^\\circ$, chứng minh $DE = \\dfrac{1}{2}AB$ và tính diện tích hình viên phân cung $DE$ của $(I)$ theo $R$.`,
    hint: `Bài toán tương tự Cụm 1 – Đề 3 (Bài 7): dùng tứ giác nội tiếp $ABDE$ tâm $I$ là trung điểm $AB$, hình bình hành $AKBH$ và tam giác đều $IED$.`,
    solutionImage: "/math/c2-d3-b7-sol.png",
    solution: `**a) Chứng minh tứ giác $ABDE$ nội tiếp và $DE \\parallel MN$.**

$\\triangle AEB$ vuông tại $E$ (vì $BE$ là đường cao) suy ra $\\triangle AEB$ nội tiếp đường tròn đường kính $AB$. $(1)$

$\\triangle ADB$ vuông tại $D$ (vì $AD$ là đường cao) suy ra $\\triangle ADB$ nội tiếp đường tròn đường kính $AB$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $A, B, D, E$ cùng thuộc một đường tròn đường kính $AB$. Suy ra tứ giác $ABDE$ nội tiếp đường tròn có tâm $I$ là trung điểm của $AB$.

Tứ giác $ABDE$ nội tiếp $\\implies \\widehat{BDE} = \\widehat{BAE} = \\dfrac{1}{2}\\text{sđ}\\wideparen{BE}$.

Xét $(O)$, ta có $\\widehat{BMN} = \\widehat{BAN} = \\dfrac{1}{2}\\text{sđ}\\wideparen{BN}$, suy ra $\\widehat{BDE} = \\widehat{BMN}$.

Hai góc này ở vị trí đồng vị, do đó $DE \\parallel MN$.

**b) Chứng minh tứ giác $AKBH$ là hình bình hành và $H, I, K$ thẳng hàng.**

$\\widehat{KAC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $KC$) $\\implies KA \\perp AC$. Mà $HE \\perp AC$ (vì $BE$ là đường cao), suy ra $KA \\parallel BH$.

$\\widehat{KBC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $KC$) $\\implies KB \\perp BC$. Mà $HD \\perp BC$ (vì $AD$ là đường cao), suy ra $KB \\parallel AH$.

Xét tứ giác $AKBH$ có $KA \\parallel BH$ và $KB \\parallel AH$. Suy ra tứ giác $AKBH$ là hình bình hành.

Mà $I$ là trung điểm của $AB$, nên $I$ cũng là trung điểm của $HK$. Vậy ba điểm $H, I, K$ thẳng hàng.

**c) Chứng minh $DE = \\dfrac{1}{2}AB$ và tính diện tích hình viên phân cung $DE$.**

Xét $\\triangle CDE$ và $\\triangle CAB$ có $\\widehat{C}$ là góc chung và $\\widehat{CDE} = \\widehat{CAE}$ (cùng bù với $\\widehat{BDE}$ trong tứ giác nội tiếp $ABDE$) $\\implies \\triangle CDE \\backsim \\triangle CAB$ (g-g).

$\\implies \\dfrac{DE}{AB} = \\dfrac{CD}{CA} = \\cos\\widehat{BCA}$. Với $\\widehat{BCA} = 60^\\circ$, ta có $\\dfrac{DE}{AB} = \\cos 60^\\circ = \\dfrac{1}{2} \\implies DE = \\dfrac{1}{2}AB$.

Tính diện tích hình viên phân:

Vẽ đường kính $AQ$ của đường tròn $(O)$. $\\widehat{ABQ} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AQ$).

Trong $(O)$, $\\widehat{AQB} = \\widehat{ACB} = 60^\\circ$ (cùng chắn cung $AB$).

Xét $\\triangle ABQ$ vuông tại $B$: $AB = AQ \\cdot \\sin\\widehat{AQB} = 2R \\cdot \\sin 60^\\circ = R\\sqrt{3}$.

Suy ra bán kính đường tròn $(I)$ là $R_{(I)} = \\dfrac{AB}{2} = \\dfrac{R\\sqrt{3}}{2}$.

Ta có $ID = IE = DE = \\dfrac{1}{2}AB \\implies \\triangle IED$ đều $\\implies DE = IE = \\dfrac{R\\sqrt{3}}{2}$.

Diện tích hình quạt $IDE$: $S_q = \\dfrac{\\pi \\cdot R_I^2 \\cdot 60}{360} = \\dfrac{\\pi \\cdot \\left(\\frac{R\\sqrt{3}}{2}\\right)^2}{6} = \\dfrac{R^2\\pi}{8}$.

Diện tích $\\triangle IED$: $S_{\\triangle} = \\dfrac{DE^2\\sqrt{3}}{4} = \\dfrac{\\left(\\frac{R\\sqrt{3}}{2}\\right)^2\\sqrt{3}}{4} = \\dfrac{3R^2\\sqrt{3}}{16}$.

Diện tích hình viên phân cung $DE$ là:
$$S = S_q - S_{\\triangle} = \\dfrac{R^2\\pi}{8} - \\dfrac{3R^2\\sqrt{3}}{16}$$`,
  },
];
