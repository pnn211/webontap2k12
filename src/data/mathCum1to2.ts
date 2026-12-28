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
    solution: `**a)** Lập bảng giá trị của $(P): y = \\dfrac{x^2}{4}$:

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|---|
| $y = \\dfrac{x^2}{4}$ | $4$ | $1$ | $0$ | $1$ | $4$ |

Vẽ đường parabol đi qua các điểm $(-4; 4), (-2; 1), (0; 0), (2; 1), (4; 4)$ đối xứng qua trục $Oy$.

**b)** Vì điểm $K(x; y) \\in (P)$ có tung độ nhỏ hơn hoành độ $1$ đơn vị nên $y = x - 1$.

Ta có phương trình hoành độ giao điểm:
$$x - 1 = \\dfrac{x^2}{4} \\iff \\dfrac{x^2}{4} - x + 1 = 0 \\iff (x - 2)^2 = 0 \\iff x = 2$$

Với $x = 2 \\implies y = 2 - 1 = 1$.

**Đáp số:** $K(2; 1)$.`,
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
    solution: `**a)** Xét phương trình $3x^2 + 2x - 5 = 0$ có $a = 3, b = 2, c = -5$.

Ta có $\\Delta = b^2 - 4ac = 2^2 - 4 \\cdot 3 \\cdot (-5) = 4 + 60 = 64 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lí Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{2}{3} \\\\ x_1x_2 = \\dfrac{c}{a} = -\\dfrac{5}{3} \\end{cases}$$

Ta có:
$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(-\\dfrac{2}{3}\\right)^2 - 2\\left(-\\dfrac{5}{3}\\right) = \\dfrac{4}{9} + \\dfrac{10}{3} = \\dfrac{34}{9}$$

Khai triển biểu thức $T$:
$$T = x_1x_2 - x_1^2 - 2x_2^2 + 2x_1x_2 + x_2^2 = 3x_1x_2 - (x_1^2 + x_2^2)$$
$$T = 3 \\cdot \\left(-\\dfrac{5}{3}\\right) - \\dfrac{34}{9} = -5 - \\dfrac{34}{9} = -\\dfrac{79}{9}$$

**Đáp số:** $T = -\\dfrac{79}{9}$.`,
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
$$162 + 135 + 170 + 150 + 180 + 175 + 190 = 1162 \\text{ (phút)}$$

Thời gian trung bình bạn Tú tự học mỗi ngày là:
$$\\dfrac{1162}{7} = 166 \\text{ (phút)}$$

**b)** Không gian mẫu $\\Omega = \\{\\text{Thứ 2; Thứ 3; Thứ 4; Thứ 5; Thứ 6; Thứ 7; Chủ nhật}\\}$ có $n(\\Omega) = 7$.

- Biến cố $A$: Các ngày có thời gian lớn hơn $170$ phút là Thứ 6 ($180$), Thứ 7 ($175$), Chủ nhật ($190$) $\\implies n(A) = 3$.
$$P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{3}{7}$$

- Biến cố $B$: Các ngày có thời gian không quá $160$ phút là Thứ 3 ($135$), Thứ 5 ($150$) $\\implies n(B) = 2$.
$$P(B) = \\dfrac{n(B)}{n(\\Omega)} = \\dfrac{2}{7}$$`,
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
    solution: `**a)** Diện tích cả miếng đất hình chữ nhật là: $x(2x + 10) = 2x^2 + 10x\\text{ (m}^2)$.

Diện tích lối đi hình bình hành là: $2 \\cdot x = 2x\\text{ (m}^2)$.

Diện tích phần đất còn lại trồng hoa là: $(2x^2 + 10x) - 2x = 2x^2 + 8x\\text{ (m}^2)$.

Vì hai miếng đất trồng hoa có diện tích bằng nhau nên diện tích trồng hoa hồng là:
$$A = \\dfrac{2x^2 + 8x}{2} = x^2 + 4x\\text{ (m}^2)$$

**b)** Theo đề bài, $A = 45 \\implies x^2 + 4x = 45 \\iff x^2 + 4x - 45 = 0$.

Giải phương trình được $x_1 = 5$ (nhận vì $x > 0$), $x_2 = -9$ (loại).

Với $x = 5$, diện tích lối đi là $S_{\\text{lối đi}} = 2 \\cdot 5 = 10\\text{ (m}^2)$.

Chi phí để làm lối đi là: $10 \\cdot 120\\,000 = 1\\,200\\,000$ (đồng).

**Đáp số:** $1\\,200\\,000$ đồng.`,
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
    solution: `**a)** Vì $6$ lon xếp vừa khít thành $2$ hàng, mỗi hàng $3$ lon nên kích thước thùng carton là:
- Chiều dài: $7 \\cdot 3 = 21$ (cm)
- Chiều rộng: $7 \\cdot 2 = 14$ (cm)
- Chiều cao: $11$ (cm)

Thể tích thùng carton là:
$$V_{\\text{thùng}} = 21 \\cdot 14 \\cdot 11 = 3234\\text{ (cm}^3)$$

**b)** Bán kính đáy mỗi lon là $R = 7 : 2 = 3,5$ (cm).

Thể tích $6$ lon nước ngọt là:
$$V_{6\\text{ lon}} = 6 \\cdot \\pi \\cdot 3,5^2 \\cdot 11 = 808,5\\pi\\text{ (cm}^3)$$

Thể tích phần còn trống trong thùng carton là:
$$V_{\\text{trống}} = 3234 - 808,5\\pi \\approx 694\\text{ (cm}^3)$$

**Đáp số:** a) $3234\\text{ cm}^3$; b) $\\approx 694\\text{ cm}^3$.`,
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
    solution: `Gọi $x$ (kg) là khối lượng thịt bò và $y$ (kg) là khối lượng thịt heo cần mua ($x, y > 0$).

Theo đề bài, ta có hệ phương trình:
$$\\begin{cases} 800x + 600y = 900 \\\\ 200x + 400y = 400 \\end{cases} \\iff \\begin{cases} 8x + 6y = 9 \\\\ x + 2y = 2 \\end{cases}$$

Giải hệ phương trình ta được: $x = 0,6$; $y = 0,7$ (nhận).

Tổng số tiền mua thịt bò và thịt heo là:
$$100\\,000 \\cdot 0,6 + 70\\,000 \\cdot 0,7 = 60\\,000 + 49\\,000 = 109\\,000 \\text{ (đồng)}$$

**Đáp số:** $109\\,000$ đồng.`,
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
    solution: `**a)** Xét $\\triangle ABO$ vuông tại $B$ ($AB \\perp OB$) nên nội tiếp đường tròn đường kính $AO$.

Xét $\\triangle ACO$ vuông tại $C$ ($AC \\perp OC$) nên nội tiếp đường tròn đường kính $AO$.

Suy ra $4$ điểm $A, B, O, C$ cùng thuộc đường tròn đường kính $AO$, nên tứ giác $ABOC$ nội tiếp.

Ta có $AB = AC$ (tính chất hai tiếp tuyến cắt nhau) và $OB = OC = R$, suy ra $OA$ là đường trung trực của $BC \\implies AO \\perp BC$ tại $H$.

**b)** Ta có $AB \\perp BD$ (tiếp tuyến) và $CK \\perp BD$ (gt) $\\implies CK \\parallel AB$.

Xét $\\triangle DAB$ có $CK \\parallel AB$, theo hệ quả định lí Thales:
$$\\dfrac{IK}{AB} = \\dfrac{DK}{DB} = \\dfrac{DK}{2R} \\quad (1)$$

Ta có $\\widehat{BCD} = 90^\\circ$ (nội tiếp chắn nửa đường tròn), kết hợp $AO \\perp BC \\implies OA \\parallel CD$.

Xét $\\triangle DKC$ và $\\triangle BOA$ có $\\widehat{CKD} = \\widehat{OBA} = 90^\\circ$ và $\\widehat{KDC} = \\widehat{BOA}$ (đồng vị, $CD \\parallel OA$).

Suy ra $\\triangle DKC \\backsim \\triangle BOA$ (g-g) $\\implies \\dfrac{CK}{BA} = \\dfrac{DK}{BO} = \\dfrac{DK}{R} \\quad (2)$.

Từ $(1)$ và $(2)$ suy ra $\\dfrac{IK}{AB} = \\dfrac{CK}{2AB} \\implies IK = \\dfrac{1}{2}CK$, nên $I$ là trung điểm của $CK$.

**c)** Vì $CK \\parallel AB$, áp dụng định lí Thales cho $\\triangle SMA$ ($IC \\parallel MA$) và $\\triangle SMB$ ($IK \\parallel MB$):
$$\\dfrac{IC}{MA} = \\dfrac{SI}{SM} = \\dfrac{IK}{MB}$$

Mà $IC = IK$ nên $MA = MB$, tức $M$ là trung điểm của $AB$.

Khi $OA = 2R$, xét $\\triangle ACO$ vuông tại $C$: $AC = \\sqrt{OA^2 - OC^2} = \\sqrt{4R^2 - R^2} = R\\sqrt{3}$.

Suy ra $S_{ACO} = S_{ABO} = \\dfrac{1}{2} OC \\cdot AC = \\dfrac{R^2\\sqrt{3}}{2}$.

Vì $M$ là trung điểm $AB$ nên $S_{AMO} = \\dfrac{1}{2} S_{ABO} = \\dfrac{R^2\\sqrt{3}}{4}$.

Vậy diện tích tứ giác $AMOC$ là:
$$S_{AMOC} = S_{AMO} + S_{ACO} = \\dfrac{R^2\\sqrt{3}}{4} + \\dfrac{R^2\\sqrt{3}}{2} = \\dfrac{3R^2\\sqrt{3}}{4}$$`,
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
    solution: `**a)** Bảng giá trị của $(P): y = -\\dfrac{1}{2}x^2$:

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|---|
| $y = -\\dfrac{1}{2}x^2$ | $-8$ | $-2$ | $0$ | $-2$ | $-8$ |

Vẽ parabol đi qua các điểm trên, nhận trục $Oy$ làm trục đối xứng và bề lõm hướng xuống dưới.

**b)** Vì điểm $M(x; y) \\in (P)$ có hoành độ bằng $2$ lần tung độ nên $x = 2y \\implies y = \\dfrac{x}{2}$.

Ta có phương trình:
$$\\dfrac{x}{2} = -\\dfrac{1}{2}x^2 \\iff \\dfrac{1}{2}x^2 + \\dfrac{1}{2}x = 0 \\iff x(x + 1) = 0$$

Suy ra $x = 0$ (loại vì $M$ khác gốc tọa độ) hoặc $x = -1$ (nhận).

Với $x = -1 \\implies y = -\\dfrac{1}{2}$.

**Đáp số:** $M\\left(-1; -\\dfrac{1}{2}\\right)$.`,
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
    solution: `**a)** Phương trình $x^2 - 5x + 1 = 0$ có $a = 1, b = -5, c = 1$.

$\\Delta = (-5)^2 - 4 \\cdot 1 \\cdot 1 = 21 > 0 \\implies$ phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lí Viète: $x_1 + x_2 = 5$, $x_1x_2 = 1$.

Ta có: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 5^2 - 2 \\cdot 1 = 23$.

$x_1^3 + x_2^3 = (x_1 + x_2)(x_1^2 - x_1x_2 + x_2^2) = 5(23 - 1) = 110$.

Biến đổi $A$:
$$A = \\dfrac{x_1(x_1^2 - 5) + x_2(x_2^2 - 5)}{x_1x_2} = \\dfrac{(x_1^3 + x_2^3) - 5(x_1 + x_2)}{x_1x_2} = \\dfrac{110 - 5 \\cdot 5}{1} = 85$$

**Đáp số:** $A = 85$.`,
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
    solution: `**a)** Chênh lệch số nam sinh và nữ sinh ở từng câu lạc bộ:
- Cờ vua: $|28 - 15| = 13$ (học sinh)
- Dân ca: $|17 - 24| = 7$ (học sinh)
- Khiêu vũ: $|24 - 35| = 11$ (học sinh)
- Bơi lội: $|45 - 40| = 5$ (học sinh)

Vậy câu lạc bộ **Cờ vua** có sự chênh lệch nhiều nhất.

**b)** Tổng số học sinh khối 6 là:
$$n(\\Omega) = (28 + 15) + (17 + 24) + (24 + 35) + (45 + 40) = 228$$

- Biến cố $A$: Tổng số học sinh nữ là $n(A) = 15 + 24 + 35 + 40 = 114$.
$$P(A) = \\dfrac{114}{228} = \\dfrac{1}{2}$$

- Biến cố $B$: Học sinh tham gia Cờ vua hoặc Dân ca có $n(B) = (28 + 15) + (17 + 24) = 84$.
$$P(B) = \\dfrac{84}{228} = \\dfrac{7}{19}$$`,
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
    solution: `**a)** Diện tích khu vườn hình chữ nhật là $xy\\text{ (m}^2)$.

Vì hồ hình tròn tiếp xúc hai cạnh nên đường kính bằng chiều rộng $x$, bán kính $R = \\dfrac{x}{2}$ (m).

Diện tích hồ hình tròn là $S_{\\text{hồ}} = \\pi \\left(\\dfrac{x}{2}\\right)^2 = \\dfrac{\\pi x^2}{4}\\text{ (m}^2)$.

Diện tích phần còn lại của khu vườn là:
$$S_{\\text{cl}} = xy - \\dfrac{\\pi x^2}{4}\\text{ (m}^2)$$

**b)** Ta có $y = 3x$ và $\\pi = 3,14$:
$$S_{\\text{cl}} = x(3x) - \\dfrac{3,14x^2}{4} = 3x^2 - 0,785x^2 = 2,215x^2$$

Theo đề bài: $2,215x^2 = 141,76 \\iff x^2 = 64 \\implies x = 8$ (vì $x > 0$).

Khi đó $y = 3 \\cdot 8 = 24$ (m).

**Đáp số:** Chiều rộng $8$ m, chiều dài $24$ m.`,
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
    solution: `**a)** Bán kính đáy ống trụ là $R = 4 : 2 = 2$ (cm).

Thể tích ống sô-cô-la hình trụ là:
$$V_{\\text{trụ}} = \\pi \\cdot 2^2 \\cdot 12 = 48\\pi \\approx 150,80\\text{ (cm}^3)$$

Thể tích một viên sô-cô-la hình cầu là:
$$V_{\\text{cầu}} = \\dfrac{4}{3}\\pi (0,5)^3 = \\dfrac{\\pi}{6} \\approx 0,52\\text{ (cm}^3)$$

**b)** Thể tích dành cho các viên sô-cô-la là:
$$V_{\\text{chứa}} = 90\\% \\cdot 48\\pi = 43,2\\pi\\text{ (cm}^3)$$

Số viên sô-cô-la tối đa chứa được là:
$$n = \\dfrac{43,2\\pi}{\\frac{\\pi}{6}} = 43,2 \\cdot 6 = 259,2$$

Vì số viên phải là số nguyên nên chứa tối đa **$259$ viên**.`,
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

Gọi $x$ (km/h) là vận tốc đạp xe của Dũng ($x > 0$) và $y$ (giờ) là thời gian đi từ lúc xe Hùng hỏng đến sân vận động ($y > 0$).

Khi đó:
- Vận tốc đạp xe của Hùng là $2x$ (km/h), vận tốc đi bộ của Hùng là $\\dfrac{x}{4}$ (km/h).
- Quãng đường Dũng đi: $S_{\\text{Dũng}} = x\\left(\\dfrac{1}{2} + y\\right)$.
- Quãng đường Hùng đi: $S_{\\text{Hùng}} = 2x \\cdot \\dfrac{1}{2} + \\dfrac{x}{4}y = x + \\dfrac{xy}{4}$.

Vì hai bạn đi cùng một quãng đường nên:
$$x\\left(\\dfrac{1}{2} + y\\right) = x + \\dfrac{xy}{4}$$

Chia hai vế cho $x > 0$:
$$\\dfrac{1}{2} + y = 1 + \\dfrac{y}{4} \\iff \\dfrac{3}{4}y = \\dfrac{1}{2} \\iff y = \\dfrac{2}{3}\\text{ (giờ)}$$

Tổng thời gian đi từ trường đến sân vận động là:
$$t = \\dfrac{1}{2} + \\dfrac{2}{3} = \\dfrac{7}{6}\\text{ (giờ)} = 70\\text{ (phút)}$$

**Đáp số:** $70$ phút.`,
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
    solution: `**a)** Vì $MA = MB$ và $OA = OB = R$ nên $MO$ là đường trung trực của $AB \\implies MO \\perp AB$ tại $H \\implies \\widehat{MHA} = 90^\\circ$.

Ta có $\\widehat{ADC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AC$) $\\implies AD \\perp MC \\implies \\widehat{MDA} = 90^\\circ$.

Suy ra $\\widehat{MDA} = \\widehat{MHA} = 90^\\circ$, nên hai điểm $D, H$ cùng nhìn đoạn $MA$ dưới góc $90^\\circ$, tức tứ giác $MDHA$ nội tiếp đường tròn đường kính $MA$.

**b)** $\\triangle MAO$ vuông tại $A$ có $AH$ là đường cao $\\implies MA^2 = MH \\cdot MO$.

$\\triangle MAC$ vuông tại $A$ có $AD$ là đường cao $\\implies MA^2 = MD \\cdot MC$.

Suy ra $MD \\cdot MC = MH \\cdot MO \\implies \\dfrac{MD}{MO} = \\dfrac{MH}{MC}$.

Xét $\\triangle MHD$ và $\\triangle MCO$ có $\\widehat{OMC}$ chung và $\\dfrac{MD}{MO} = \\dfrac{MH}{MC} \\implies \\triangle MHD \\backsim \\triangle MCO$ (c-g-c) $\\implies \\widehat{MHD} = \\widehat{ACD}$.

Mà $\\widehat{ACD} = \\widehat{DBA}$ (hai góc nội tiếp cùng chắn cung $AD$ của $(O)$) $\\implies \\widehat{MHD} = \\widehat{DBA}$.

**c)** Ta có $\\widehat{MHD} + \\widehat{BHD} = 90^\\circ \\implies \\widehat{DBA} + \\widehat{BHD} = 90^\\circ$.

Trong $\\triangle HBD$, suy ra $\\widehat{HDB} = 180^\\circ - 90^\\circ = 90^\\circ$.

Khi $MA = 2R = AC$, $\\triangle MAC$ vuông cân tại $A \\implies \\widehat{ACD} = 45^\\circ \\implies \\widehat{HBD} = 45^\\circ \\implies \\triangle HBD$ vuông cân tại $D$.

Kẻ $DQ \\perp AB$ tại $Q$, suy ra $DQ = \\dfrac{1}{2}HB$.

Ta có $MO = \\sqrt{MA^2 + OA^2} = R\\sqrt{5}$; $AH = \\dfrac{MA \\cdot OA}{MO} = \\dfrac{2R}{\\sqrt{5}} \\implies AB = \\dfrac{4R}{\\sqrt{5}}$, $HB = \\dfrac{2R}{\\sqrt{5}}$, $DQ = \\dfrac{R}{\\sqrt{5}}$.

Diện tích $\\triangle ABD$:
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
    solution: `**a)** Bảng giá trị của $(P): y = x^2$:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|---|
| $y = x^2$ | $4$ | $1$ | $0$ | $1$ | $4$ |

Vẽ đồ thị parabol đối xứng qua trục $Oy$, đỉnh tại $O(0; 0)$, bề lõm quay lên trên.

**b)** Điểm $M \\in (P)$ có tung độ $y = 25 \\implies x^2 = 25 \\iff x = 5$ hoặc $x = -5$.

**Đáp số:** $(5; 25)$ và $(-5; 25)$.`,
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
    solution: `**a)** Phương trình $2x^2 - 4x + 1 = 0$ có $\\Delta = (-4)^2 - 4 \\cdot 2 \\cdot 1 = 8 > 0 \\implies$ phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lí Viète: $x_1 + x_2 = 2$, $x_1x_2 = \\dfrac{1}{2}$.

Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 2^2 - 2 \\cdot \\dfrac{1}{2} = 3$.

Biến đổi biểu thức $A$:
$$A = x_1^2 + 2026x_1 + x_2^2 + 2027x_2 - x_2 = (x_1^2 + x_2^2) + 2026(x_1 + x_2)$$
$$A = 3 + 2026 \\cdot 2 = 4055$$

**Đáp số:** $A = 4055$.`,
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
    solution: `**a)** Số học sinh đạt kết quả học tập Tốt là:
$$221 + 215 + 207 + 193 = 836 \\text{ (học sinh)}$$

**b)** Tổng số học sinh toàn trường là:
$$n(\\Omega) = (221 + 305 + 50) + (215 + 292 + 61) + (207 + 275 + 77) + (193 + 318 + 75) = 2304$$

- Biến cố $A$: $n(A) = 836 \\implies P(A) = \\dfrac{836}{2304} = \\dfrac{209}{576}$.
- Số học sinh Khá: $305 + 292 + 275 + 318 = 1190$.
- Biến cố $B$: $n(B) = 836 + 1190 = 2026 \\implies P(B) = \\dfrac{2026}{2304} = \\dfrac{1013}{1152}$.`,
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
    solution: `**a)** Cạnh mảnh vườn hình vuông ban đầu là $\\sqrt{81} = 9$ (m).

Chiều dài hình chữ nhật mới: $9 + x + 3x = 9 + 4x$ (m).

Chiều rộng hình chữ nhật mới: $9 + x + 2x = 9 + 3x$ (m).

Diện tích mảnh vườn sau khi mở rộng là:
$$S = (9 + 4x)(9 + 3x) = 12x^2 + 63x + 81\\text{ (m}^2)$$

**b)** Diện tích mảnh vườn sau khi tăng thêm là $81 + 810 = 891\\text{ (m}^2)$.

Ta có phương trình:
$$12x^2 + 63x + 81 = 891 \\iff 12x^2 + 63x - 810 = 0$$

Giải phương trình được $x_1 = 6$ (nhận vì $x > 0$), $x_2 = -\\dfrac{45}{4}$ (loại).

**Đáp số:** $x = 6$.`,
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
    solution: `**a)** Bán kính đáy mỗi lỗ hình trụ: $r = 2,5 : 2 = 1,25$ (cm).

Thể tích khối hình hộp chữ nhật: $V_{\\text{hộp}} = 20 \\cdot 8 \\cdot 8 = 1280\\text{ (cm}^3)$.

Thể tích $4$ lỗ hình trụ: $V_{\\text{lỗ}} = 4 \\cdot 3,14 \\cdot 1,25^2 \\cdot 20 = 392,5\\text{ (cm}^3)$.

Thể tích đất sét để làm một viên gạch:
$$V = 1280 - 392,5 = 887,5\\text{ (cm}^3)$$

**b)** Số lượng gạch Bác Tư đã mua là $10 \\cdot 1000 = 10\\,000$ (viên).

Tổng số tiền Bác Tư mua gạch là:
$$10\\,000 \\cdot 2\\,500 = 25\\,000\\,000 \\text{ (đồng)}$$

**Đáp số:** a) $887,5\\text{ cm}^3$; b) $25\\,000\\,000$ đồng.`,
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
    solution: `**a)** Gọi $x (\\%)$ và $y (\\%)$ lần lượt là nồng độ mặn của nguồn nước thứ nhất và thứ hai ($x, y > 0$).

Tổng thể tích mỗi lần pha là $200 + 300 = 500$ (ml). Ta có hệ phương trình:
$$\\begin{cases} 200\\cdot\\dfrac{x}{100} + 300\\cdot\\dfrac{y}{100} = 500\\cdot\\dfrac{27}{100} \\\\ 300\\cdot\\dfrac{x}{100} + 200\\cdot\\dfrac{y}{100} = 500\\cdot\\dfrac{28}{100} \\end{cases} \\iff \\begin{cases} 2x + 3y = 135 \\\\ 3x + 2y = 140 \\end{cases}$$

Giải hệ ta được $x = 30$, $y = 25$. Vậy nồng độ mặn lần lượt là $30\\%$ và $25\\%$.

**b)** Gọi $a, b\\text{ (m}^3)$ lần lượt là thể tích nước nguồn $1$ và nguồn $2$ cần dùng ($a, b > 0$).

Ta có hệ phương trình:
$$\\begin{cases} a + b = 4 \\\\ 0,3a + 0,25b = 4 \\cdot 0,28 = 1,12 \\end{cases} \\implies \\begin{cases} a = 2,4 \\\\ b = 1,6 \\end{cases}$$

**Đáp số:** Nguồn $1$: $2,4\\text{ m}^3$; Nguồn $2$: $1,6\\text{ m}^3$.`,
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
    solution: `**a)** $\\triangle AEB$ vuông tại $E$ và $\\triangle ADB$ vuông tại $D$ nên $4$ điểm $A, B, D, E$ cùng thuộc đường tròn đường kính $AB$ có tâm $I$ là trung điểm $AB$.

Trong $(I)$: $\\widehat{BDE} = \\widehat{BAE}$ (cùng chắn cung $BE$). Trong $(O)$: $\\widehat{BMN} = \\widehat{BAN}$ (cùng chắn cung $BN$).

Suy ra $\\widehat{BDE} = \\widehat{BMN}$, mà hai góc ở vị trí đồng vị nên $DE \\parallel MN$.

**b)** Ta có $\\widehat{KAC} = 90^\\circ \\implies KA \\perp AC$, mà $BH \\perp AC \\implies KA \\parallel BH$.

Tương tự $\\widehat{KBC} = 90^\\circ \\implies KB \\perp BC$, mà $AH \\perp BC \\implies KB \\parallel AH$.

Do đó $AKBH$ là hình bình hành. Hai đường chéo $AB$ và $HK$ cắt nhau tại trung điểm $I$ của mỗi đường, suy ra $H, I, K$ thẳng hàng.

**c)** Xét $\\triangle CDE$ và $\\triangle CAB$ có $\\widehat{C}$ chung và $\\widehat{CDE} = \\widehat{CAB}$ (cùng bù $\\widehat{BDE}$).

Suy ra $\\triangle CDE \\backsim \\triangle CAB$ (g-g) $\\implies \\dfrac{DE}{AB} = \\dfrac{CD}{CA} = \\cos\\widehat{BCA} = \\cos 60^\\circ = \\dfrac{1}{2} \\implies DE = \\dfrac{1}{2}AB$.

Kẻ đường kính $AQ$ của $(O)$, ta có $AB = AQ \\cdot \\sin 60^\\circ = R\\sqrt{3}$.

Bán kính đường tròn $(I)$ là $r = \\dfrac{AB}{2} = \\dfrac{R\\sqrt{3}}{2}$. Vì $ID = IE = DE = r$ nên $\\triangle IED$ đều, $\\widehat{DIE} = 60^\\circ$.

Diện tích hình viên phân cung $DE$ là:
$$S = S_{\\text{quạt } IDE} - S_{\\triangle IED} = \\dfrac{\\pi r^2 \\cdot 60}{360} - \\dfrac{r^2\\sqrt{3}}{4} = \\dfrac{R^2\\pi}{8} - \\dfrac{3R^2\\sqrt{3}}{16}$$`,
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
    solution: `**a)** Bảng giá trị của $(P): y = \\dfrac{3}{2}x^2$:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|---|---|---|---|---|---|
| $y = \\dfrac{3}{2}x^2$ | $6$ | $1,5$ | $0$ | $1,5$ | $6$ |

Vẽ đồ thị parabol đối xứng qua trục $Oy$, đỉnh $O(0; 0)$, bề lõm quay lên trên.

**b)** Vì điểm thuộc $(P)$ có tung độ bằng $24$ nên $y = 24$.

Ta có phương trình:
$$\\dfrac{3}{2}x^2 = 24 \\iff x^2 = 16 \\iff x = 4 \\text{ hoặc } x = -4$$

**Đáp số:** $(4; 24)$ và $(-4; 24)$.`,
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
    solution: `**a)** Phương trình $-3x^2 + 2x + 4 = 0$ có $a = -3, b = 2, c = 4$.

Ta có $\\Delta = b^2 - 4ac = 2^2 - 4 \\cdot (-3) \\cdot 4 = 4 + 48 = 52 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lí Viète:
$$x_1 + x_2 = -\\dfrac{2}{-3} = \\dfrac{2}{3}; \\qquad x_1x_2 = \\dfrac{4}{-3} = -\\dfrac{4}{3}$$

Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(\\dfrac{2}{3}\\right)^2 - 2\\left(-\\dfrac{4}{3}\\right) = \\dfrac{4}{9} + \\dfrac{8}{3} = \\dfrac{28}{9}$.

Vậy:
$$A = \\dfrac{2(x_1^2 + x_2^2)}{x_1x_2} = \\dfrac{2 \\cdot \\frac{28}{9}}{-\\frac{4}{3}} = -\\dfrac{14}{3}$$

**Đáp số:** $A = -\\dfrac{14}{3}$.`,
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
    solution: `**a)** Có tất cả **$6$ kết quả** có thể xảy ra:
$$\\Omega = \\{\\text{(Phúc, Bình, An); (Phúc, An, Bình); (Bình, Phúc, An); (Bình, An, Phúc); (An, Phúc, Bình); (An, Bình, Phúc)}\\}$$

**b)** Số phần tử không gian mẫu là $n(\\Omega) = 6$.

- Biến cố $A$: "Phúc được thanh toán cuối cùng" gồm $2$ kết quả: (Bình, An, Phúc), (An, Bình, Phúc) $\\implies n(A) = 2$.
$$P(A) = \\dfrac{2}{6} = \\dfrac{1}{3}$$

- Biến cố $B$: "An được thanh toán trước Bình" gồm $3$ kết quả: (Phúc, An, Bình), (An, Phúc, Bình), (An, Bình, Phúc) $\\implies n(B) = 3$.
$$P(B) = \\dfrac{3}{6} = \\dfrac{1}{2}$$`,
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
    hint: `Lối đi gồm hai dải hình chữ nhật ghép vuông góc nhau dọc theo hai cạnh $14$ m và $26$ m (kích thước tổng $26 + 2$? Kiểm tra hình vẽ gốc).`,
    solution: `**a)** Từ hình vẽ, phần lối đi gồm các dải chữ nhật có chiều rộng $x$ dọc theo hai cạnh sân bóng rổ:
$$S = 15x + 28x + x^2 = x^2 + 43x\\text{ (m}^2)$$

**b)** Theo đề bài, diện tích lối đi là $129\\text{ m}^2$:
$$x^2 + 43x = 129 \\iff x^2 + 43x - 129 = 0$$

Giải phương trình được $x = 3$ (nhận vì $x > 0$) hoặc $x = -46$ (loại).

Quãng đường An đi từ cửa vào đến cửa ra dọc theo các cạnh lối đi là:
$$15 + 3 + 28 = 46\\text{ (m)}$$

**Đáp số:** $46$ m.`,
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
    solution: `**a)** Bán kính thúng gạo: $R = 50 : 2 = 25$ (cm).

Thể tích phần gạo nửa hình cầu: $V_1 = \\dfrac{2}{3}\\pi \\cdot 25^3 = \\dfrac{31250}{3}\\pi\\text{ (cm}^3)$.

Thể tích phần gạo hình nón: $V_2 = \\dfrac{1}{3}\\pi \\cdot 25^2 \\cdot 15 = 3125\\pi\\text{ (cm}^3)$.

Tổng thể tích gạo trong thúng:
$$V = \\dfrac{31250}{3}\\pi + 3125\\pi = \\dfrac{40625}{3}\\pi \\approx 42542,4\\text{ (cm}^3)$$

**b)** Thể tích mỗi lon sữa bò: $V_{\\text{lon}} = \\pi \\cdot 5^2 \\cdot 15 = 375\\pi\\text{ (cm}^3)$.

Lượng gạo ăn mỗi ngày ($5$ lon, mỗi lon $90\\%$):
$$V_{\\text{ngày}} = 5 \\cdot 0,9 \\cdot 375\\pi = 1687,5\\pi\\text{ (cm}^3)$$

Số ngày ăn được: $\\dfrac{40625}{3}\\pi : 1687,5\\pi \\approx 8,02$ (ngày).

Vậy ăn được nhiều nhất **$8$ ngày**.`,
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
    solution: `Gọi $x$ là số học sinh nam và $y$ là số học sinh nữ của lớp 9A ($x, y \\in \\mathbb{N}^*$).

Theo đề bài ta có hệ phương trình:
$$\\begin{cases} \\dfrac{1}{4}x = \\dfrac{1}{3}y \\\\ \\dfrac{3}{4}x + \\dfrac{2}{3}y = 20 \\end{cases}$$

Từ phương trình đầu $\\implies y = \\dfrac{3}{4}x$, thế vào phương trình thứ hai:
$$\\dfrac{3}{4}x + \\dfrac{2}{3}\\cdot\\dfrac{3}{4}x = 20 \\iff \\dfrac{5}{4}x = 20 \\iff x = 16 \\implies y = 12$$

**Đáp số:** $16$ học sinh nam và $12$ học sinh nữ.`,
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
    solution: `**a)** $\\triangle ADH$ vuông tại $D$ và $\\triangle AEH$ vuông tại $E$ nên $4$ điểm $A, D, H, E$ cùng thuộc đường tròn đường kính $AH$ tâm $I$.

$\\triangle BDC$ vuông tại $D$ và $\\triangle BEC$ vuông tại $E$ nên $4$ điểm $B, D, E, C$ cùng thuộc đường tròn đường kính $BC$ tâm $O$.

**b)** $\\triangle ADH$ vuông tại $D$ có trung tuyến $DI \\implies IA = ID \\implies \\widehat{IDA} = \\widehat{IAD}$.

$\\triangle BDC$ vuông tại $D$ có trung tuyến $DO \\implies OB = OD \\implies \\widehat{ODB} = \\widehat{OBD}$.

Mà $\\widehat{IAD} + \\widehat{OBD} = \\widehat{HAM} + \\widehat{ABM} = 90^\\circ$ (do $\\triangle ABM$ vuông tại $M$).

Suy ra $\\widehat{IDA} + \\widehat{ODB} = 90^\\circ \\implies \\widehat{IDO} = 90^\\circ \\implies ID$ là tiếp tuyến của $(O)$.

Tương tự $\\widehat{IEO} = 90^\\circ$, kết hợp $\\widehat{IMO} = 90^\\circ$ nên $5$ điểm $I, D, O, M, E$ cùng thuộc đường tròn đường kính $OI$. Suy ra tứ giác $OMED$ nội tiếp.

**c)** Trong $\\triangle ABM$ vuông tại $M$: $BM = \\dfrac{AM}{\\tan 45^\\circ} = AM$.

Trong $\\triangle ACM$ vuông tại $M$: $CM = \\dfrac{AM}{\\tan 60^\\circ} = \\dfrac{AM}{\\sqrt{3}}$.

Ta có $BC = BM + CM = 2R \\iff AM\\left(1 + \\dfrac{1}{\\sqrt{3}}\\right) = 2R \\iff AM = \\dfrac{2R\\sqrt{3}}{\\sqrt{3}+1} = R\\sqrt{3}(\\sqrt{3}-1) = R(3 - \\sqrt{3})$.

Diện tích $\\triangle ABC$:
$$S = \\dfrac{1}{2}BC \\cdot AM = \\dfrac{1}{2} \\cdot 2R \\cdot R(3 - \\sqrt{3}) = R^2(3 - \\sqrt{3})$$`,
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
    solution: `**a)** Bảng giá trị của $(P): y = \\dfrac{1}{2}x^2$:

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|---|
| $y = \\dfrac{1}{2}x^2$ | $8$ | $2$ | $0$ | $2$ | $8$ |

Vẽ đồ thị parabol đối xứng qua trục $Oy$, đỉnh $O(0; 0)$, bề lõm hướng lên trên.

**b)** Điểm $M \\in (P)$ có tung độ gấp đôi hoành độ nên $y = 2x$.

Ta có $\\dfrac{1}{2}x^2 = 2x \\iff \\dfrac{1}{2}x(x - 4) = 0 \\iff x = 0$ (loại) hoặc $x = 4$ (nhận).

Với $x = 4 \\implies y = 8$.

**Đáp số:** $M(4; 8)$.`,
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
    solution: `**a)** Phương trình $2x^2 - 8x - 3 = 0$ có $\\Delta = (-8)^2 - 4 \\cdot 2 \\cdot (-3) = 88 > 0 \\implies$ có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lí Viète: $x_1 + x_2 = 4$, $x_1x_2 = -\\dfrac{3}{2}$.

Ta có $x_1^2 + x_2^2 = 4^2 - 2\\left(-\\dfrac{3}{2}\\right) = 19$.

$$A = (x_1^2 + x_2^2) - 2(x_1 + x_2) = 19 - 2 \\cdot 4 = 11$$

**Đáp số:** $A = 11$.`,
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
    solution: `**a)** Chênh lệch số lượng máy tính giữa $2$ loại trong $6$ tháng:
- Tháng Một: $|80 - 30| = 50$
- Tháng Hai: $|41 - 21| = 20$
- Tháng Ba: $|38 - 23| = 15$
- Tháng Bốn: $|50 - 20| = 30$
- Tháng Năm: $|43 - 14| = 29$
- Tháng Sáu: $|59 - 7| = 52$

Vậy chênh lệch ít nhất vào **tháng Ba** ($15$ máy).

**b)** $n(\\Omega) = 6$.

- Biến cố $A$: Các tháng có máy để bàn $\\le 30$ là tháng Ba ($23$), Bốn ($20$), Năm ($14$), Sáu ($7$) $\\implies n(A) = 4 \\implies P(A) = \\dfrac{4}{6} = \\dfrac{2}{3}$.

- Biến cố $B$: Các tháng có chênh lệch $\\le 20$ là tháng Hai ($20$) và tháng Ba ($15$) $\\implies n(B) = 2 \\implies P(B) = \\dfrac{2}{6} = \\dfrac{1}{3}$.`,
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
    solution: `**a)** Bán kính vòng ngoài của hình vành khuyên là $R = a + (a - 1) = 2a - 1$ (m).

Diện tích phần trồng hoa cúc (hình vành khuyên) là:
$$M = \\pi(2a - 1)^2 - \\pi a^2 = \\pi(4a^2 - 4a + 1 - a^2) = \\pi(3a^2 - 4a + 1)\\text{ (m}^2)$$

**b)** Vì diện tích hoa hồng bằng diện tích hoa cúc nên:
$$\\pi a^2 = \\pi(3a^2 - 4a + 1) \\iff 2a^2 - 4a + 1 = 0$$

Giải phương trình được $a = \\dfrac{2 \\pm \\sqrt{2}}{2}$. Vì $a > 1$ nên nhận $a = \\dfrac{2 + \\sqrt{2}}{2} \\approx 1,7$ (m).

**Đáp số:** $a \\approx 1,7$ m.`,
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
    solution: `**a)** Thể tích khối hộp bên ngoài: $V_{\\text{hộp}} = 195 \\cdot 135 \\cdot 90 = 2\\,369\\,250\\text{ (mm}^3)$.

Bán kính mỗi lỗ trụ: $r = 28 : 2 = 14$ (mm).

Thể tích $6$ lỗ trụ: $V_{\\text{lỗ}} = 6 \\cdot 3,14 \\cdot 14^2 \\cdot 195 = 719\\,740,8\\text{ (mm}^3)$.

Thể tích nguyên vật liệu làm $1$ viên gạch:
$$V = 2\\,369\\,250 - 719\\,740,8 = 1\\,649\\,509,2\\text{ (mm}^3)$$

**b)** Tổng thể tích nguyên liệu cho $10\\,000$ viên gạch là:
$$10\\,000 \\cdot 1\\,649\\,509,2\\text{ mm}^3 = 16,495092\\text{ m}^3$$

Do hao hụt $10\\%$, thể tích đất cần chuẩn bị là: $16,495092 : 0,9 = 18,32788\\text{ (m}^3)$.

Thể tích $1$ khối đất nung là: $2,1 \\cdot 1,5 \\cdot 1,5 = 4,725\\text{ (m}^3)$.

Số khối đất cần là: $18,32788 : 4,725 \\approx 3,88 \\implies$ cần **$4$ khối đất**.`,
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
    solution: `Gọi $x$ là số nhà đầu dãy và $y$ là số nhà cuối dãy ($x, y \\in \\mathbb{N}^*$ chẵn).

Vì có $6$ số chẵn liên tiếp nên $y - x = (6 - 1) \\cdot 2 = 10$.

Phép chia $y$ cho $x$ được thương $2$ dư $2$ nên $y = 2x + 2$ ($x > 2$).

Ta có hệ phương trình:
$$\\begin{cases} y - x = 10 \\\\ y = 2x + 2 \\end{cases} \\implies \\begin{cases} x = 8 \\\\ y = 18 \\end{cases}$$

**Đáp số:** Số nhà lần lượt là $8, 10, 12, 14, 16, 18$.`,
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
    solution: `**a)** $\\widehat{BAC} = 90^\\circ$ và $\\widehat{BDC} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn).

Suy ra $\\triangle SAH$ vuông tại $A$ và $\\triangle SDH$ vuông tại $D$, nên $4$ điểm $S, A, H, D$ cùng thuộc đường tròn đường kính $SH$. Vậy $SAHD$ nội tiếp.

**b)** Trong đường tròn $(I)$ đường kính $SH$, $IA = IH \\implies \\widehat{IAH} = \\widehat{IHA} = \\widehat{MHC}$ (đối đỉnh).

Trong $\\triangle SBC$, $AC$ và $BD$ là hai đường cao cắt nhau tại $H$ nên $H$ là trực tâm $\\implies SM \\perp BC$ tại $M$.

Tứ giác $DMCH$ có $\\widehat{HDC} = \\widehat{HMC} = 90^\\circ$ nên nội tiếp $\\implies \\widehat{MDC} = \\widehat{MHC}$.

Vậy $\\widehat{IAH} = \\widehat{MDC}$.

**c)** $\\triangle SAD \\backsim \\triangle SCB$ (g-g, vì $\\widehat{S}$ chung và $\\widehat{SAD} = \\widehat{SCB}$) $\\implies \\dfrac{AD}{CB} = \\dfrac{SA}{SC} = \\cos\\widehat{BSC} = \\cos 60^\\circ = \\dfrac{1}{2}$.

Do đó $AD = 6 \\cdot \\dfrac{1}{2} = 3$ (cm).

Đường tròn ngoại tiếp $\\triangle SAD$ chính là $(I)$ có $\\widehat{AID} = 2\\widehat{ASD} = 120^\\circ$.

Kẻ $IQ \\perp AD$ tại $Q$, suy ra $QD = 1,5$ cm và $\\widehat{DIQ} = 60^\\circ \\implies ID = \\dfrac{1,5}{\\sin 60^\\circ} = \\sqrt{3}$ (cm).`,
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
    solution: `**a)** Bảng giá trị của $(P): y = -\\dfrac{1}{2}x^2$:

| $x$ | $-4$ | $-2$ | $0$ | $2$ | $4$ |
|---|---|---|---|---|---|
| $y = -\\dfrac{1}{2}x^2$ | $-8$ | $-2$ | $0$ | $-2$ | $-8$ |

Vẽ đồ thị parabol đối xứng qua trục $Oy$, bề lõm quay xuống dưới.

**b)** Với $y = -\\dfrac{1}{2}$, ta có $-\\dfrac{1}{2}x^2 = -\\dfrac{1}{2} \\iff x^2 = 1 \\iff x = 1$ hoặc $x = -1$.

**Đáp số:** $\\left(1; -\\dfrac{1}{2}\\right)$ và $\\left(-1; -\\dfrac{1}{2}\\right)$.`,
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
    solution: `**a)** Phương trình $3x^2 - 2x - 5 = 0$ có $\\Delta = (-2)^2 - 4 \\cdot 3 \\cdot (-5) = 64 > 0 \\implies$ phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lí Viète: $x_1 + x_2 = \\dfrac{2}{3}$, $x_1x_2 = -\\dfrac{5}{3}$.

$x_1^2 + x_2^2 = \\left(\\dfrac{2}{3}\\right)^2 - 2\\left(-\\dfrac{5}{3}\\right) = \\dfrac{34}{9}$.

$$M = (x_1^2 + x_2^2) - (x_1 + x_2) = \\dfrac{34}{9} - \\dfrac{2}{3} = \\dfrac{28}{9}$$

**Đáp số:** $M = \\dfrac{28}{9}$.`,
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
    solution: `**a)** Dựa vào biểu đồ: THÀNH: $5$, PHỐ: $4$, HỒ: $7$, CHÍ: $2$, MINH: $5$.

Tổng số thẻ là $n(\\Omega) = 5 + 4 + 7 + 2 + 5 = 23$ (thẻ).

Các loại thẻ tên ngắn ($\\le 3$ chữ cái) là PHỐ, HỒ, CHÍ có tổng số thẻ là:
$$4 + 7 + 2 = 13 \\text{ (thẻ)}$$

**b)** Biến cố $A$ gồm thẻ THÀNH và MINH $\\implies n(A) = 5 + 5 = 10$.

$$P(A) = \\dfrac{10}{23}$$`,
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
    solution: `**a)** Chiều rộng mỗi khu vườn rau là $35 - 0,5 - 0,5 = 34$ (m).

Chiều dài vườn rau thứ hai là $x - 15$ (m).

Tổng diện tích trồng rau của hai khu vườn là:
$$S = 34x + 34(x - 15) = 68x - 510\\text{ (m}^2)$$

**b)** Chiều dài cả khu đất lớn là $0,5 + x + 1,5 + (x - 15) + 0,5 = 2x - 12,5$ (m).

Diện tích khu đất lớn là $35(2x - 12,5) = 70x - 437,5\\text{ (m}^2)$.

Theo đề bài: $(70x - 437,5) - (68x - 510) = 162,5 \\iff 2x + 72,5 = 162,5 \\iff x = 45$ (nhận).

Tổng diện tích hai khu trồng rau là $S = 68 \\cdot 45 - 510 = 2550\\text{ (m}^2)$.`,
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
    solution: `**a)** Bán kính đáy bồn là $R = 1,4 : 2 = 0,7$ (m), bán kính phao là $r = 0,3$ (m).

Thể tích phần chứa nước và phao (nửa bồn):
$$V_1 = \\pi \\cdot 0,7^2 \\cdot \\dfrac{3,25}{2} = 0,79625\\pi\\text{ (m}^3)$$

Thể tích phao: $V_{\\text{phao}} = \\dfrac{4}{3}\\pi \\cdot 0,3^3 = 0,036\\pi\\text{ (m}^3)$.

Thể tích nước trong bồn:
$$V_{\\text{nước}} = 0,79625\\pi - 0,036\\pi = 0,76025\\pi \\approx 2,4\\text{ (m}^3)$$

**b)** Phần không gian trống cần bơm thêm bằng nửa bồn: $V_{\\text{trống}} = 0,79625\\pi\\text{ (m}^3)$.

Thời gian bơm đầy:
$$t = \\dfrac{0,79625\\pi}{0,0024} \\approx 1042,29\\text{ (giây)} \\approx 17\\text{ (phút)}$$

**Đáp số:** a) $\\approx 2,4\\text{ m}^3$; b) $\\approx 17$ phút.`,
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
    solution: `Gọi $x$ (giờ) là số giờ làm trong định mức và $y$ (giờ) là số giờ làm thêm ngoài định mức ($0 < x, y < 212$).

Tiền công mỗi giờ làm thêm: $38\\,000 \\cdot 150\\% = 57\\,000$ (đồng).

Ta có hệ phương trình:
$$\\begin{cases} x + y = 212 \\\\ 38\\,000x + 57\\,000y = 8\\,436\\,000 \\end{cases} \\iff \\begin{cases} x + y = 212 \\\\ 2x + 3y = 444 \\end{cases}$$

Giải hệ phương trình được $x = 192$, $y = 20$ (nhận).

**Đáp số:** $20$ giờ.`,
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
    solution: `**a)** $\\triangle AEB$ vuông tại $E$, $\\triangle ADB$ vuông tại $D$ nên $4$ điểm $A, B, D, E$ cùng thuộc đường tròn tâm $I$ đường kính $AB$ ($I$ là trung điểm $AB$).

Ta có $\\widehat{BDE} = \\widehat{BAE} = \\widehat{BMN}$ (cùng chắn cung $BN$ trên $(O)$) $\\implies DE \\parallel MN$.

**b)** $\\widehat{KAC} = 90^\\circ \\implies KA \\perp AC$, mà $BH \\perp AC \\implies KA \\parallel BH$.

Tương tự $KB \\parallel AH \\implies AKBH$ là hình bình hành $\\implies$ hai đường chéo $AB, HK$ cắt nhau tại trung điểm $I$, nên $H, I, K$ thẳng hàng.

**c)** $\\triangle CDE \\backsim \\triangle CAB$ (g-g) $\\implies \\dfrac{DE}{AB} = \\cos\\widehat{BCA} = \\cos 60^\\circ = \\dfrac{1}{2} \\implies DE = \\dfrac{1}{2}AB$.

Kẻ đường kính $AQ$ của $(O) \\implies AB = 2R\\sin 60^\\circ = R\\sqrt{3}$.

Bán kính của $(I)$ là $r = \\dfrac{AB}{2} = \\dfrac{R\\sqrt{3}}{2}$. $\\triangle IED$ đều cạnh $r \\implies \\widehat{DIE} = 60^\\circ$.

Diện tích hình viên phân cung $DE$ là:
$$S = S_{\\text{quạt } IDE} - S_{\\triangle IED} = \\dfrac{R^2\\pi}{8} - \\dfrac{3R^2\\sqrt{3}}{16}$$`,
  },
];
