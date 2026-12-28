import { MathExamSet, QuestionItem } from "@/types";

export const MATH_SETS_CUM_3_4: MathExamSet[] = [
  {
    id: "cum3-de1",
    cum: 3,
    deSo: 1,
    label: "Cụm 3 · Đề tham khảo 1",
    title: "Cụm 3 – Đề tham khảo 1 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c3d1-b1",
      "toan-c3d1-b2",
      "toan-c3d1-b3",
      "toan-c3d1-b4",
      "toan-c3d1-b5",
      "toan-c3d1-b6",
      "toan-c3d1-b7",
    ],
  },
  {
    id: "cum3-de2",
    cum: 3,
    deSo: 2,
    label: "Cụm 3 · Đề tham khảo 2",
    title: "Cụm 3 – Đề tham khảo 2 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c3d2-b1",
      "toan-c3d2-b2",
      "toan-c3d2-b3",
      "toan-c3d2-b4",
      "toan-c3d2-b5",
      "toan-c3d2-b6",
      "toan-c3d2-b7",
    ],
  },
  {
    id: "cum3-de3",
    cum: 3,
    deSo: 3,
    label: "Cụm 3 · Đề tham khảo 3",
    title: "Cụm 3 – Đề tham khảo 3 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c3d3-b1",
      "toan-c3d3-b2",
      "toan-c3d3-b3",
      "toan-c3d3-b4",
      "toan-c3d3-b5",
      "toan-c3d3-b6",
      "toan-c3d3-b7",
    ],
  },
  {
    id: "cum4-de1",
    cum: 4,
    deSo: 1,
    label: "Cụm 4 · Đề tham khảo 1",
    title: "Cụm 4 – Đề tham khảo 1 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c4d1-b1",
      "toan-c4d1-b2",
      "toan-c4d1-b3",
      "toan-c4d1-b4",
      "toan-c4d1-b5",
      "toan-c4d1-b6",
      "toan-c4d1-b7",
    ],
  },
  {
    id: "cum4-de2",
    cum: 4,
    deSo: 2,
    label: "Cụm 4 · Đề tham khảo 2",
    title: "Cụm 4 – Đề tham khảo 2 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c4d2-b1",
      "toan-c4d2-b2",
      "toan-c4d2-b3",
      "toan-c4d2-b4",
      "toan-c4d2-b5",
      "toan-c4d2-b6",
      "toan-c4d2-b7",
    ],
  },
  {
    id: "cum4-de3",
    cum: 4,
    deSo: 3,
    label: "Cụm 4 · Đề tham khảo 3",
    title: "Cụm 4 – Đề tham khảo 3 (2026–2027)",
    description: "Bộ đề tham khảo Tuyển sinh 10 TP.HCM — 7 bài tự luận (120 phút, thang điểm 10), kèm gợi ý & lời giải chi tiết.",
    questionIds: [
      "toan-c4d3-b1",
      "toan-c4d3-b2",
      "toan-c4d3-b3",
      "toan-c4d3-b4",
      "toan-c4d3-b5",
      "toan-c4d3-b6",
      "toan-c4d3-b7",
    ],
  },
];

export const MATH_QUESTIONS_CUM_3_4: QuestionItem[] = [
  // ==================== CỤM 3 - ĐỀ 1 ====================
  {
    id: "toan-c3d1-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 3 – Đề 1 · Bài 1",
    prompt: `Cho parabol $(P): y = -\\dfrac{1}{2}x^2$.

a) Vẽ đồ thị $(P)$ trên hệ trục tọa độ.

b) Tìm tọa độ các điểm $D$ thuộc $(P)$ (khác gốc tọa độ) có tung độ gấp đôi hoành độ.`,
    hint: `Thay $y = 2x$ vào phương trình $(P)$.`,
    solutionImage: "/math/c3-d1-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = -\\dfrac{1}{2}x^2$ đi qua các điểm $(-4; -8), (-2; -2), (0; 0), (2; -2), (4; -8)$ (xem hình gốc phía trên).

**b)** Vì $D \\in (P)$ có tung độ gấp đôi hoành độ nên $y = 2x$.

Ta có $2x = -\\dfrac{1}{2}x^2 \\iff \\dfrac{1}{2}x^2 + 2x = 0 \\iff x = 0$ (loại) hoặc $x = -4$ (nhận).

Với $x = -4 \\implies y = 2 \\cdot (-4) = -8$.

**Đáp số:** $D(-4; -8)$.`,
  },
  {
    id: "toan-c3d1-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 1 · Bài 2",
    prompt: `Cho phương trình $x^2 - 4x - 2 = 0$.

a) Chứng minh phương trình trên có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, tính giá trị của biểu thức $A = \\dfrac{x_1^2}{x_2} + \\dfrac{x_2^2}{x_1}$.`,
    hint: `Quy đồng $A = \\dfrac{x_1^3 + x_2^3}{x_1x_2} = \\dfrac{(x_1 + x_2)(x_1^2 - x_1x_2 + x_2^2)}{x_1x_2}$.`,
    solution: `**a)** Phương trình $x^2 - 4x - 2 = 0$ có $\\Delta = (-4)^2 - 4 \\cdot 1 \\cdot (-2) = 24 > 0 \\implies$ có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lí Viète: $x_1 + x_2 = 4$, $x_1x_2 = -2$.

$x_1^2 + x_2^2 = 4^2 - 2(-2) = 20$.

$$A = \\dfrac{x_1^3 + x_2^3}{x_1x_2} = \\dfrac{(x_1 + x_2)(x_1^2 - x_1x_2 + x_2^2)}{x_1x_2} = \\dfrac{4 \\cdot (20 + 2)}{-2} = -44$$

**Đáp số:** $A = -44$.`,
  },
  {
    id: "toan-c3d1-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 3 – Đề 1 · Bài 3",
    prompt: `Khảo sát số giờ tự học tại nhà trong một tuần của một nhóm học sinh trong lớp. Kết quả được biểu diễn qua biểu đồ đoạn thẳng sau:

a) Tính số giờ tự học trung bình trong tuần của một học sinh trong nhóm.

b) Tính xác suất thực nghiệm của biến cố $M$: "Học sinh được chọn có số giờ tự học từ $8$ giờ trở lên".

c) Tính xác suất thực nghiệm của biến cố $N$: "Học sinh được chọn có số giờ tự học ít hơn $7$ giờ".`,
    promptImages: ["/math/c3-d1-b3.png"],
    hint: `Đọc các cặp (số giờ; số học sinh): $(9; 2), (5; 4), (8; 6), (6; 8), (7; 10)$. Tổng $30$ học sinh.`,
    solution: `**a)** Tổng số học sinh: $2 + 4 + 6 + 8 + 10 = 30$ (học sinh).

Tổng số giờ tự học của cả nhóm:
$$9 \\cdot 2 + 5 \\cdot 4 + 8 \\cdot 6 + 6 \\cdot 8 + 7 \\cdot 10 = 204\\text{ (giờ)}$$

Số giờ tự học trung bình của một học sinh: $\\dfrac{204}{30} = 6,8$ (giờ).

**b)** $n(\\Omega) = 30$. Số học sinh học từ $8$ giờ trở lên (mức $8$ và $9$ giờ): $n(M) = 6 + 2 = 8$.
$$P(M) = \\dfrac{8}{30} = \\dfrac{4}{15}$$

**c)** Số học sinh học ít hơn $7$ giờ (mức $5$ và $6$ giờ): $n(N) = 4 + 8 = 12$.
$$P(N) = \\dfrac{12}{30} = \\dfrac{2}{5}$$`,
  },
  {
    id: "toan-c3d1-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 1 · Bài 4",
    prompt: `Một sân vận động có hình dạng gồm một hình chữ nhật có chiều rộng là $x$ (mét), chiều dài là $y$ (mét) và hai nửa hình tròn bằng nhau (đường kính là chiều rộng $x$ của hình chữ nhật) áp vào hai chiều rộng của hình chữ nhật như hình vẽ.

a) Viết biểu thức tính chu vi $P$ của đường chạy bao quanh sân vận động theo $x$ và $y$.

b) Biết chiều dài gấp $1,5$ lần chiều rộng và chu vi sân là $314,16$ m. Ban quản lý dự định trải cỏ nhân tạo toàn bộ mặt sân với giá $250\\,000$ đồng/$\\text{m}^2$. Tính tổng chi phí để hoàn thành dự định trên (lấy $\\pi = 3,14$, các kết quả làm tròn đến hàng phần trăm).`,
    promptImages: ["/math/c3-d1-b4.png"],
    hint: `Hai nửa đường tròn ghép lại thành $1$ đường tròn đường kính $x$.`,
    solution: `**a)** Chu vi đường chạy gồm hai cạnh dài $y$ và một đường tròn đường kính $x$:
$$P = 2y + \\pi x$$

**b)** Vì $y = 1,5x$ và $\\pi = 3,14$:
$$P = 2(1,5x) + 3,14x = 6,14x = 314,16 \\implies x = \\dfrac{314,16}{6,14} \\approx 51,17\\text{ (m)}$$

Suy ra $y = 1,5x \\approx 76,75$ (m).

Diện tích mặt sân:
$$S = xy + \\pi\\left(\\dfrac{x}{2}\\right)^2 = xy + \\dfrac{\\pi x^2}{4} \\approx 5982,07\\text{ (m}^2)$$

Tổng chi phí trải cỏ: $5982,07 \\cdot 250\\,000 \\approx 1\\,495\\,516\\,632,11$ (đồng).`,
  },
  {
    id: "toan-c3d1-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 1 · Bài 5",
    prompt: `Một cơ sở sản xuất nến thơm thiết kế một mẫu quà tặng cao cấp. Mỗi bộ sản phẩm bao gồm một viên nến thơm có hình dạng hình cầu bán kính $R = 4$ cm. Viên nến này được đặt vào bên trong một hộp nhựa hình trụ trong suốt sao cho viên nến nằm vừa khít, tiếp xúc với mặt đáy và mặt xung quanh của hộp.

a) Tính thể tích của hộp nhựa hình trụ và thể tích của viên nến hình cầu (kết quả làm tròn đến hàng phần trăm, lấy $\\pi = 3,14$).

b) Để cố định viên nến và trang trí, cơ sở sản xuất đổ đầy phần không gian trống giữa viên nến và hộp nhựa bằng các hạt sáp màu li ti. Biết mỗi $100\\text{ cm}^3$ hạt sáp màu có giá là $15\\,000$ đồng. Tính chi phí tiền mua hạt sáp màu để sản xuất $500$ bộ quà tặng như trên.`,
    promptImages: ["/math/c3-d1-b5.png"],
    hint: `Hộp trụ vừa khít quả cầu bán kính $R = 4$ cm nên có bán kính đáy $r = 4$ cm và chiều cao $h = 2R = 8$ cm.`,
    solution: `**a)** Hộp nhựa hình trụ có bán kính đáy $r = R = 4$ cm và chiều cao $h = 2R = 8$ cm.

Thể tích hộp trụ: $V_{\\text{trụ}} = 3,14 \\cdot 4^2 \\cdot 8 = 401,92\\text{ (cm}^3)$.

Thể tích viên nến cầu: $V_{\\text{cầu}} = \\dfrac{4}{3} \\cdot 3,14 \\cdot 4^3 \\approx 267,95\\text{ (cm}^3)$.

**b)** Thể tích phần trống mỗi hộp: $V_{\\text{trống}} = 401,92 - 267,95 = 133,97\\text{ (cm}^3)$.

Giá $1\\text{ cm}^3$ hạt sáp là $15\\,000 : 100 = 150$ (đồng).

Chi phí sản xuất $500$ bộ quà tặng:
$$500 \\cdot 133,97 \\cdot 150 = 10\\,047\\,750 \\text{ (đồng)}$$`,
  },
  {
    id: "toan-c3d1-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 1 · Bài 6",
    prompt: `Hai xe máy cùng xuất phát từ thành phố $A$ đến thành phố $B$. Tốc độ của xe thứ nhất gấp $1,2$ lần tốc độ xe thứ hai. Sau khi đi được $30$ phút, xe thứ nhất gặp sự cố nên phải giảm tốc độ xuống chỉ còn bằng một nửa tốc độ của xe thứ hai để tiếp tục hành trình. Biết rằng hai xe đến $B$ cùng một lúc. Hỏi thời gian xe thứ hai đi từ $A$ đến $B$ là bao nhiêu phút? (Giả sử tốc độ các xe không đổi trên từng chặng).`,
    hint: `Gọi vận tốc xe hai là $v$ và thời gian đi là $t$ (giờ, $t > 0,5$). Cho hai quãng đường bằng nhau rồi rút gọn $v$.`,
    solution: `Gọi $v$ (km/h) là vận tốc xe thứ hai ($v > 0$) và $t$ (giờ) là thời gian hai xe đi từ $A$ đến $B$ ($t > 0,5$).

Quãng đường xe hai đi là $S = vt$.

Quãng đường xe một đi: $S = 1,2v \\cdot 0,5 + \\dfrac{v}{2}(t - 0,5) = 0,6v + 0,5vt - 0,25v$.

Suy ra $vt = 0,35v + 0,5vt$. Chia hai vế cho $v > 0$:
$$t = 0,35 + 0,5t \\iff 0,5t = 0,35 \\iff t = 0,7\\text{ (giờ)} = 42\\text{ (phút)}$$

**Đáp số:** $42$ phút.`,
  },
  {
    id: "toan-c3d1-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 3 – Đề 1 · Bài 7",
    prompt: `Cho tam giác $ABC$ có ba góc nhọn ($AB < AC$) nội tiếp đường tròn $(O; 5\\text{ cm})$; các đường cao $AD, BE$ cắt nhau tại $H$. Kẻ đường kính $AK$ của đường tròn $(O)$.

a) Chứng minh $AC \\perp KC$ và $\\triangle ABD \\backsim \\triangle AKC$.

b) Chứng minh tứ giác $CDHE$ nội tiếp và $AH \\cdot AD = AE \\cdot AC$.

c) Giả sử $BC = 8$ cm, tính độ dài $AH$.`,
    hint: `c) Kẻ $OM \\perp BC$ tại $M$, chứng minh $BHCK$ là hình bình hành $\\implies OM$ là đường trung bình $\\triangle AHK \\implies AH = 2OM$.`,
    solution: `**a)** $\\widehat{ACK} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AK$) $\\implies AC \\perp KC$.

Xét $\\triangle ABD$ và $\\triangle AKC$ có $\\widehat{ADB} = \\widehat{ACK} = 90^\\circ$ và $\\widehat{ABD} = \\widehat{AKC}$ (cùng chắn cung $AC$) $\\implies \\triangle ABD \\backsim \\triangle AKC$ (g-g).

**b)** $\\widehat{HDC} = \\widehat{HEC} = 90^\\circ \\implies 4$ điểm $H, D, C, E$ cùng thuộc đường tròn đường kính $HC \\implies$ tứ giác $CDHE$ nội tiếp.

$\\triangle AHE \\backsim \\triangle ACD$ (g-g, $\\widehat{DAC}$ chung, $\\widehat{AEH} = \\widehat{ADC} = 90^\\circ$) $\\implies \\dfrac{AH}{AC} = \\dfrac{AE}{AD} \\implies AH \\cdot AD = AE \\cdot AC$.

**c)** Kẻ $OM \\perp BC$ tại $M \\implies M$ là trung điểm $BC \\implies MC = 4$ cm.

Trong $\\triangle OMC$ vuông tại $M$: $OM = \\sqrt{OC^2 - MC^2} = \\sqrt{5^2 - 4^2} = 3$ (cm).

Ta có $BH \\parallel CK$ (cùng $\\perp AC$) và $CH \\parallel BK$ (cùng $\\perp AB$) $\\implies BHCK$ là hình bình hành $\\implies M$ là trung điểm $HK$.

Suy ra $OM$ là đường trung bình của $\\triangle AHK \\implies AH = 2OM = 6$ (cm).`,
  },

  // ==================== CỤM 3 - ĐỀ 2 ====================
  {
    id: "toan-c3d2-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 3 – Đề 2 · Bài 1",
    prompt: `Cho parabol $(P): y = \\dfrac{x^2}{2}$.

a) Vẽ đồ thị $(P)$ trên hệ trục tọa độ.

b) Tìm tọa độ những điểm thuộc $(P)$ có tung độ bằng $4$.`,
    hint: `Thay $y = 4$ vào $y = \\dfrac{x^2}{2}$.`,
    solutionImage: "/math/c3-d2-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = \\dfrac{x^2}{2}$ đi qua các điểm $(-4; 8), (-2; 2), (0; 0), (2; 2), (4; 8)$ (xem hình gốc phía trên).

**b)** Thay $y = 4$: $\\dfrac{x^2}{2} = 4 \\iff x^2 = 8 \\iff x = \\pm 2\\sqrt{2}$.

**Đáp số:** $(2\\sqrt{2}; 4)$ và $(-2\\sqrt{2}; 4)$.`,
  },
  {
    id: "toan-c3d2-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 2 · Bài 2",
    prompt: `Cho phương trình $3x^2 + 2x - 3 = 0$.

a) Chứng minh phương trình trên có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, tính giá trị của biểu thức $M = (x_1 - 2x_2)(x_2 - x_1) + x_2^2$.`,
    hint: `Rút gọn $M = 3x_1x_2 - (x_1^2 + x_2^2)$.`,
    solution: `**a)** $\\Delta = 2^2 - 4 \\cdot 3 \\cdot (-3) = 40 > 0 \\implies$ phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo Viète: $x_1 + x_2 = -\\dfrac{2}{3}$, $x_1x_2 = -1$.

$x_1^2 + x_2^2 = \\left(-\\dfrac{2}{3}\\right)^2 - 2(-1) = \\dfrac{22}{9}$.

$$M = 3x_1x_2 - (x_1^2 + x_2^2) = 3(-1) - \\dfrac{22}{9} = -\\dfrac{49}{9}$$`,
  },
  {
    id: "toan-c3d2-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 3 – Đề 2 · Bài 3",
    prompt: `Thu nhập và chi phí là hai chỉ số quan trọng phản ánh hiệu quả tài chính của cá nhân hoặc doanh nghiệp. Biểu đồ cột kép dưới đây biểu diễn thu nhập và chi phí (đơn vị: triệu đồng) trong một tuần của một cửa hàng.

a) Trong tuần này, cửa hàng có lợi nhuận cao nhất là ngày thứ mấy?

b) Chọn ngẫu nhiên một ngày trong tuần, tính xác suất của các biến cố sau:
- $A$: "Ngày được chọn có thu nhập lớn hơn $200$ triệu đồng".
- $B$: "Ngày được chọn có lợi nhuận lớn hơn $50$ triệu đồng".`,
    promptImages: ["/math/c3-d2-b3.png"],
    hint: `Lợi nhuận = Thu nhập $-$ Chi phí.`,
    solution: `**a)** Lợi nhuận từng ngày (triệu đồng):
- Thứ 2: $150 - 100 = 50$; Thứ 3: $200 - 150 = 50$; Thứ 4: $180 - 130 = 50$;
- Thứ 5: $250 - 180 = 70$; Thứ 6: $220 - 170 = 50$; Thứ 7: $300 - 250 = 50$;
- Chủ nhật: $280 - 200 = 80$.

Vậy lợi nhuận cao nhất vào **Chủ nhật** ($80$ triệu đồng).

**b)** $n(\\Omega) = 7$.
- Biến cố $A$: Thứ 5, Thứ 6, Thứ 7, Chủ nhật $\\implies n(A) = 4 \\implies P(A) = \\dfrac{4}{7}$.
- Biến cố $B$: Thứ 5 ($70$) và Chủ nhật ($80$) $\\implies n(B) = 2 \\implies P(B) = \\dfrac{2}{7}$.`,
  },
  {
    id: "toan-c3d2-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 2 · Bài 4",
    prompt: `Nhà ông Năm có một khu vườn hình vuông với kích thước cạnh là $3x$ (mét). Ông Năm muốn xây một hồ cá hình tròn tiếp xúc với các cạnh của khu vườn như hình vẽ.

a) Viết biểu thức $S$ biểu thị diện tích hồ cá theo $x$.

b) Sau khi xây hồ cá, ông Năm quyết định trồng cỏ nhân tạo cho phần đất còn lại của khu vườn. Biết rằng, trong quá trình thi công, tỉ lệ hao hụt cỏ là $10\\%$ (tính trên diện tích cỏ thực tế cần trồng). Ông Năm đã mua tổng cộng số cỏ với chi phí là $425\\,700$ đồng, với giá mỗi mét vuông cỏ là $50\\,000$ đồng. Em hãy tính diện tích ban đầu của khu vườn nhà ông Năm? (Lấy $\\pi \\approx 3,14$).`,
    promptImages: ["/math/c3-d2-b4.png"],
    hint: `Bán kính hồ cá $r = \\dfrac{3x}{2}$. Diện tích cỏ đã mua $= 110\\% \\cdot S_{\\text{cỏ}}$.`,
    solution: `**a)** Bán kính hồ cá là $r = \\dfrac{3x}{2}$. Diện tích hồ cá:
$$S = \\pi\\left(\\dfrac{3x}{2}\\right)^2 = \\dfrac{9\\pi}{4}x^2\\text{ (m}^2)$$

**b)** Diện tích cỏ đã mua: $S_{\\text{mua}} = \\dfrac{425\\,700}{50\\,000} = 8,514\\text{ (m}^2)$.

Vì hao hụt $10\\%$ nên diện tích cỏ thực tế cần trồng là: $S_{\\text{cỏ}} = \\dfrac{8,514}{1,1} = 7,74\\text{ (m}^2)$.

Ta có: $9x^2 - \\dfrac{9 \\cdot 3,14}{4}x^2 = 1,935x^2 = 7,74 \\implies x^2 = 4 \\implies x = 2$.

Diện tích ban đầu của khu vườn là $(3x)^2 = 6^2 = 36\\text{ (m}^2)$.`,
  },
  {
    id: "toan-c3d2-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 2 · Bài 5",
    prompt: `Một thùng lấy nước bằng tôn có dạng hình trụ có chiều cao là $36$ cm và đường kính đáy là $3$ dm.

a) Tính thể tích của thùng nước đó.

b) Người ta sử dụng thùng trên để múc nước đổ vào một bể chứa có dung tích $1\\text{ m}^3$. Hỏi sau $40$ lần lấy nước, bể đã đầy nước hay chưa? Biết rằng mỗi lần lấy, người ta chỉ múc $90\\%$ thùng để nước không đổ ra ngoài.`,
    promptImages: ["/math/c3-d2-b5.png"],
    hint: `Đổi $3\\text{ dm} = 30\\text{ cm} \\implies R = 15\\text{ cm}$. Đổi $1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$.`,
    solution: `**a)** Đổi $d = 3\\text{ dm} = 30\\text{ cm} \\implies R = 15$ cm.

Thể tích thùng nước: $V = \\pi \\cdot 15^2 \\cdot 36 = 8100\\pi\\text{ (cm}^3) \\approx 25,45\\text{ lít}$.

**b)** Lượng nước sau $40$ lần múc ($90\\%$ thùng mỗi lần):
$$V_{40} = 40 \\cdot 0,9 \\cdot 8100\\pi = 291\\,600\\pi \\approx 916\\,298\\text{ (cm}^3) \\approx 0,916\\text{ m}^3 < 1\\text{ m}^3$$

Vậy sau $40$ lần lấy nước, **bể chưa đầy nước**.`,
  },
  {
    id: "toan-c3d2-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 2 · Bài 6",
    prompt: `Trong một nhà máy, có hai máy sản xuất tự động cùng được lập trình để sản xuất một số lượng linh kiện bằng nhau, theo cùng một thời gian dự kiến để phục vụ một đơn hàng. Tuy nhiên khi đi vào hoạt động, máy thứ nhất được điều chỉnh tốc độ, mỗi giờ sản xuất được thêm $3$ linh kiện so với công suất dự kiến. Nhờ đó, máy thứ nhất đã hoàn thành toàn bộ số lượng linh kiện được giao trước thời hạn dự kiến $2$ giờ. Máy thứ hai cũng được tăng tốc độ, mỗi giờ sản xuất thêm $5$ linh kiện so với công suất dự kiến. Nhờ đó, máy thứ hai đã hoàn thành công việc trước thời hạn dự kiến $3$ giờ và sản xuất được thêm $15$ linh kiện nữa. Tính số lượng linh kiện mà mỗi máy phải sản xuất theo kế hoạch ban đầu?`,
    hint: `Gọi $x$ (linh kiện/giờ) là năng suất dự kiến và $y$ (giờ) là thời gian dự kiến ($x \\in \\mathbb{N}^*, y > 3$).`,
    solution: `Gọi $x$ (linh kiện/giờ) là năng suất dự kiến và $y$ (giờ) là thời gian dự kiến ($x \\in \\mathbb{N}^*, y > 3$).

Theo đề bài ta có hệ phương trình:
$$\\begin{cases} (x + 3)(y - 2) = xy \\\\ (x + 5)(y - 3) = xy + 15 \\end{cases} \\iff \\begin{cases} -2x + 3y = 6 \\\\ -3x + 5y = 30 \\end{cases}$$

Giải hệ phương trình được $x = 60$, $y = 42$ (nhận).

Số linh kiện mỗi máy phải sản xuất theo kế hoạch ban đầu là:
$$60 \\cdot 42 = 2520 \\text{ (linh kiện)}$$`,
  },
  {
    id: "toan-c3d2-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 3 – Đề 2 · Bài 7",
    prompt: `Từ một điểm $M$ nằm ngoài đường tròn $(O; R)$ với $OM = 2R$, kẻ hai tiếp tuyến $MA, MC$ đến đường tròn ($A, C$ là các tiếp điểm). Vẽ đường kính $AB$ của đường tròn $(O)$. Gọi $D$ là giao điểm thứ hai của $MB$ với $(O)$. $OM$ cắt $AC$ tại $H$.

a) Chứng minh tam giác $ABD$ vuông và $OM \\perp AC$ tại $H$.

b) Chứng minh $OD^2 = OH \\cdot OM$ và $\\widehat{ODH} = \\widehat{DAC}$.

c) Gọi $K$ là trung điểm $BD$. Tia $AC$ cắt $OK$ tại $E$. Tính diện tích tam giác $OEB$ theo $R$.`,
    hint: `c) Chứng minh $OK \\cdot OE = OH \\cdot OM = OB^2 \\implies \\triangle OBK \\backsim \\triangle OEB \\implies \\widehat{OBE} = 90^\\circ$.`,
    solution: `**a)** $\\widehat{ADB} = 90^\\circ$ (chắn nửa đường tròn đường kính $AB$) $\\implies \\triangle ABD$ vuông tại $D$.

$MA = MC, OA = OC = R \\implies OM$ là trung trực của $AC \\implies OM \\perp AC$ tại $H$.

**b)** $\\triangle OAM$ vuông tại $A$, đường cao $AH \\implies OA^2 = OH \\cdot OM \\implies OD^2 = OH \\cdot OM$.

Suy ra $\\triangle ODH \\backsim \\triangle OMD$ (c-g-c) $\\implies \\widehat{ODH} = \\widehat{OMD}$.

Tứ giác $AHDM$ có $\\widehat{AHM} = \\widehat{ADM} = 90^\\circ$ nên nội tiếp $\\implies \\widehat{OMD} = \\widehat{HAD} = \\widehat{DAC}$.

Vậy $\\widehat{ODH} = \\widehat{DAC}$.

**c)** $OK \\perp BD$ tại $K$. $\\triangle OHE \\backsim \\triangle OKM$ (g-g) $\\implies OK \\cdot OE = OH \\cdot OM = OB^2$.

Suy ra $\\triangle OBK \\backsim \\triangle OEB$ (c-g-c) $\\implies \\widehat{OBE} = \\widehat{OKB} = 90^\\circ \\implies \\triangle OEB$ vuông tại $B$.

Vì $OM = 2R \\implies \\cos\\widehat{AOM} = \\dfrac{R}{2R} = \\dfrac{1}{2} \\implies \\widehat{AOM} = 60^\\circ \\implies \\widehat{BAE} = 30^\\circ$.

Trong $\\triangle ABE$ vuông tại $B$: $BE = AB \\tan 30^\\circ = \\dfrac{2R\\sqrt{3}}{3}$.

$$S_{OEB} = \\dfrac{1}{2} \\cdot OB \\cdot BE = \\dfrac{1}{2} \\cdot R \\cdot \\dfrac{2R\\sqrt{3}}{3} = \\dfrac{R^2\\sqrt{3}}{3}$$`,
  },

  // ==================== CỤM 3 - ĐỀ 3 ====================
  {
    id: "toan-c3d3-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 3 – Đề 3 · Bài 1",
    prompt: `Cho hàm số $(P): y = -\\dfrac{1}{2}x^2$.

a) Vẽ đồ thị $(P)$ của hàm số trên.

b) Tìm những điểm thuộc đồ thị $(P)$ có hoành độ gấp hai lần tung độ.`,
    hint: `Thay $x = 2y \\implies y = \\dfrac{1}{2}x$ vào phương trình $(P)$.`,
    solutionImage: "/math/c3-d3-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = -\\dfrac{1}{2}x^2$ (xem hình gốc phía trên).

**b)** Vì hoành độ gấp hai lần tung độ nên $x = 2y \\implies y = \\dfrac{1}{2}x$.

Ta có $\\dfrac{1}{2}x = -\\dfrac{1}{2}x^2 \\iff \\dfrac{1}{2}x(x + 1) = 0 \\iff x = 0$ hoặc $x = -1$.

**Đáp số:** $(0; 0)$ và $\\left(-1; -\\dfrac{1}{2}\\right)$.`,
  },
  {
    id: "toan-c3d3-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 3 · Bài 2",
    prompt: `Cho phương trình: $2x^2 - 7x + 4 = 0$.

a) Chứng minh phương trình trên có hai nghiệm phân biệt $x_1; x_2$.

b) Không giải phương trình. Hãy tính giá trị của biểu thức: $Q = \\dfrac{x_1}{x_2 + 2} - x_1 + \\dfrac{x_2}{x_1 + 2} - x_2$.`,
    hint: `Nhóm $Q = \\left(\\dfrac{x_1}{x_2 + 2} + \\dfrac{x_2}{x_1 + 2}\\right) - (x_1 + x_2)$ rồi quy đồng.`,
    solution: `**a)** $\\Delta = (-7)^2 - 4 \\cdot 2 \\cdot 4 = 17 > 0 \\implies$ phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo Viète: $x_1 + x_2 = \\dfrac{7}{2}$, $x_1x_2 = 2$.

$x_1^2 + x_2^2 = \\left(\\dfrac{7}{2}\\right)^2 - 2 \\cdot 2 = \\dfrac{33}{4}$.

$$Q = \\dfrac{x_1^2 + 2x_1 + x_2^2 + 2x_2}{x_1x_2 + 2(x_1 + x_2) + 4} - (x_1 + x_2) = \\dfrac{\\frac{33}{4} + 7}{2 + 7 + 4} - \\dfrac{7}{2} = \\dfrac{61}{52} - \\dfrac{7}{2} = -\\dfrac{121}{52}$$

**Đáp số:** $Q = -\\dfrac{121}{52}$.`,
  },
  {
    id: "toan-c3d3-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 3 – Đề 3 · Bài 3",
    prompt: `Hai trường $A$ và $B$ đã phối hợp tổ chức ngày hội thể thao nhân kỉ niệm ngày thành lập Đoàn TNCS Hồ Chí Minh. Biểu đồ dưới đây biểu diễn số huy chương Vàng, Bạc và Đồng của hai trường $A$ và $B$ đạt được trong ngày hội thao.

a) Tổng số huy chương các loại (Vàng, Bạc, Đồng) của trường nào cao hơn?

b) Xét phép thử lấy ngẫu nhiên $1$ huy chương trong tổng số các huy chương của trường $A$. Hãy tính xác suất của biến cố $A$: "Huy chương lấy được là huy chương Bạc".

c) Xét phép thử lấy ngẫu nhiên $1$ huy chương trong tổng số các huy chương của cả hai trường $A$ và $B$. Hãy tính xác suất của biến cố $B$: "Huy chương lấy được không phải là huy chương Bạc".`,
    promptImages: ["/math/c3-d3-b3.png"],
    hint: `Trường A: $9 + 8 + 10 = 27$. Trường B: $8 + 11 + 12 = 31$.`,
    solution: `**a)** Tổng huy chương trường $A$: $9 + 8 + 10 = 27$; trường $B$: $8 + 11 + 12 = 31$. Vậy **trường $B$** cao hơn.

**b)** Trong $27$ huy chương của trường $A$ có $8$ huy chương Bạc $\\implies P(A) = \\dfrac{8}{27}$.

**c)** Tổng số huy chương hai trường: $27 + 31 = 58$. Số huy chương Bạc là $8 + 11 = 19$.

Số huy chương không phải Bạc là $58 - 19 = 39 \\implies P(B) = \\dfrac{39}{58}$.`,
  },
  {
    id: "toan-c3d3-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 3 · Bài 4",
    prompt: `Nhằm chào mừng ngày "Quốc tế thiếu nhi" ($1$ tháng $6$), $14$ học sinh gồm cả nam và nữ đã tham gia gói $96$ phần quà để tặng các em nhỏ. Biết tổng số phần quà mà các bạn nam gói được bằng tổng số quà mà các bạn nữ gói được; số phần quà mỗi bạn nữ gói được nhiều hơn số phần quà mỗi bạn nam gói được là $2$ phần. Hỏi có bao nhiêu học sinh nam, bao nhiêu học sinh nữ tham gia gói quà?`,
    hint: `Mỗi nhóm gói được $96 : 2 = 48$ phần quà.`,
    solution: `Gọi $x$ là số học sinh nam ($x \\in \\mathbb{N}^*, x < 14$) $\\implies$ số học sinh nữ là $14 - x$.

Mỗi nhóm nam và nữ đều gói được $96 : 2 = 48$ (phần quà).

Ta có phương trình:
$$\\dfrac{48}{14 - x} - \\dfrac{48}{x} = 2 \\iff 48x - 48(14 - x) = 2x(14 - x) \\iff 2x^2 + 68x - 672 = 0$$

Giải phương trình được $x = 8$ (nhận) hoặc $x = -42$ (loại).

**Đáp số:** $8$ học sinh nam và $6$ học sinh nữ.`,
  },
  {
    id: "toan-c3d3-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 3 · Bài 5",
    prompt: `Một cốc nước hình trụ có chiều cao $15$ cm, bán kính đáy là $3$ cm và lượng nước ban đầu trong cốc cao $12$ cm (giả sử độ dày thành cốc và đáy cốc không đáng kể).

a) Tính thể tích của nước trong cốc.

b) Thả chìm hoàn toàn vào cốc $3$ viên bi thủy tinh hình cầu có cùng bán kính là $2$ cm thì nước trong cốc có bị tràn ra ngoài không? Nếu có, hãy tính thể tích nước bị tràn ra ngoài? (Biết $\\pi \\approx 3,14$).`,
    promptImages: ["/math/c3-d3-b5.png"],
    hint: `So sánh tổng thể tích $3$ viên bi với phần thể tích trống phía trên mực nước ($15 - 12 = 3$ cm).`,
    solution: `**a)** Thể tích nước trong cốc:
$$V_{\\text{nước}} = \\pi \\cdot 3^2 \\cdot 12 = 108\\pi \\approx 339,12\\text{ (cm}^3)$$

**b)** Thể tích $3$ viên bi: $V_{\\text{bi}} = 3 \\cdot \\dfrac{4}{3}\\pi \\cdot 2^3 = 32\\pi\\text{ (cm}^3)$.

Thể tích phần trống còn lại trong cốc: $V_{\\text{trống}} = \\pi \\cdot 3^2 \\cdot (15 - 12) = 27\\pi\\text{ (cm}^3)$.

Vì $32\\pi > 27\\pi$ nên **nước bị tràn ra ngoài**.

Thể tích nước tràn ra: $V_{\\text{tràn}} = 32\\pi - 27\\pi = 5\\pi \\approx 15,7\\text{ (cm}^3)$.`,
  },
  {
    id: "toan-c3d3-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 3 – Đề 3 · Bài 6",
    prompt: `Trên bản vẽ, một mảnh đất có dạng hình vuông với độ dài cạnh $x$ (m) (hình vuông $ABCD$) dùng để xây biệt thự, kiến trúc sư thiết kế một hồ bơi mini có dạng hình chữ nhật ở một góc của khu đất như hình vẽ bên.

a) Hãy viết biểu thức thu gọn $S$ (theo $x$) biểu thị phần diện tích còn lại của khu đất sau khi làm hồ bơi.

b) Cho biết diện tích đất dùng để làm hồ bơi là $32\\text{ m}^2$ và $16 < x$. Hãy tính độ dài cạnh hình vuông của khu đất.`,
    promptImages: ["/math/c3-d3-b6.png"],
    hint: `Kích thước hồ bơi là $(x - 16)$ và $(x - 12)$.`,
    solution: `**a)** Hồ bơi có hai kích thước là $x - 16$ (m) và $x - 12$ (m).

Diện tích phần đất còn lại:
$$S = x^2 - (x - 16)(x - 12) = x^2 - (x^2 - 28x + 192) = 28x - 192\\text{ (m}^2)$$

**b)** Ta có $(x - 16)(x - 12) = 32 \\iff x^2 - 28x + 160 = 0 \\iff x = 20$ hoặc $x = 8$.

Vì $x > 16$ nên nhận $x = 20$ (m).

**Đáp số:** $20$ m.`,
  },
  {
    id: "toan-c3d3-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 3 – Đề 3 · Bài 7",
    prompt: `Cho tam giác $ABC$ nhọn ($AB < AC$) nội tiếp đường tròn tâm $O$ bán kính $R$. Các đường cao $AD, BE, CK$ của tam giác $ABC$ cắt nhau tại $H$ ($D \\in BC, E \\in AC, K \\in AB$). Đường thẳng $AD$ cắt đường tròn $(O)$ tại $M$ ($M$ khác $A$).

a) Chứng minh: $\\triangle ABD \\backsim \\triangle CBK$, từ đó suy ra $CB$ là tia phân giác của $\\widehat{KCM}$.

b) Đường thẳng $BE$ cắt đường tròn $(O)$ tại $Q$ ($Q$ khác $B$). Gọi $I$ là trung điểm của $BC$, đường thẳng $IE$ cắt $AQ$ tại $G$. Chứng minh $EG \\perp AQ$.

c) Giả sử $\\widehat{BAC} = 60^\\circ$. Tính bán kính đường tròn ngoại tiếp tam giác $BOC$ theo $R$.`,
    hint: `c) $\\widehat{BOC} = 120^\\circ$. Gọi $O'$ là tâm đường tròn ngoại tiếp $\\triangle BOC \\implies \\triangle O'BO$ đều.`,
    solution: `**a)** $\\triangle ABD \\backsim \\triangle CBK$ (g-g, $\\widehat{ADB} = \\widehat{CKB} = 90^\\circ$, $\\widehat{B}$ chung) $\\implies \\widehat{BAD} = \\widehat{BCK}$.

Mà $\\widehat{BAD} = \\widehat{BCM}$ (cùng chắn cung $BM$) $\\implies \\widehat{BCK} = \\widehat{BCM} \\implies CB$ là phân giác $\\widehat{KCM}$.

**b)** $\\triangle BEC$ vuông tại $E$ có trung tuyến $EI \\implies IE = IC \\implies \\widehat{IEC} = \\widehat{ACB} = \\widehat{AEG}$ (đối đỉnh).

Mà $\\widehat{ACB} = \\widehat{AQE}$ (cùng chắn cung $AB$) $\\implies \\widehat{AEG} = \\widehat{AQE}$.

Xét $\\triangle AEG$ và $\\triangle AQE$ có $\\widehat{EAQ}$ chung và $\\widehat{AEG} = \\widehat{AQE} \\implies \\triangle AEG \\backsim \\triangle AQE$ (g-g) $\\implies \\widehat{AGE} = \\widehat{AEQ} = 90^\\circ \\implies EG \\perp AQ$.

**c)** $\\widehat{BOC} = 2\\widehat{BAC} = 120^\\circ$, suy ra $\\widehat{BOI} = 60^\\circ$.

Tâm $O'$ đường tròn ngoại tiếp $\\triangle BOC$ nằm trên đường trung trực $OI$ của $BC$.

Xét $\\triangle O'BO$ có $O'B = O'O$ và $\\widehat{BOO'} = 60^\\circ \\implies \\triangle O'BO$ đều $\\implies O'B = OB = R$.

Vậy bán kính đường tròn ngoại tiếp $\\triangle BOC$ là **$R$**.`,
  },

  // ==================== CỤM 4 - ĐỀ 1 ====================
  {
    id: "toan-c4d1-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 4 – Đề 1 · Bài 1",
    prompt: `a) Vẽ đồ thị hàm số $y = \\dfrac{1}{2}x^2$ $(P)$.

b) Tìm điểm $M$ thuộc $(P)$ có tung độ gấp đôi hoành độ và khác $0$.`,
    hint: `Thay $y = 2x$ vào $y = \\dfrac{1}{2}x^2$.`,
    solutionImage: "/math/c4-d1-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = \\dfrac{1}{2}x^2$ (xem hình gốc phía trên).

**b)** Ta có $\\dfrac{1}{2}x^2 = 2x \\iff x = 0$ (loại) hoặc $x = 4$ (nhận) $\\implies y = 8$.

**Đáp số:** $M(4; 8)$.`,
  },
  {
    id: "toan-c4d1-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 1 · Bài 2",
    prompt: `Cho phương trình: $3x^2 - 2x - 2 = 0$.

a) Chứng tỏ phương trình luôn có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, tính giá trị biểu thức $A = x_1^3 + x_2^3 - 3x_1^2x_2 - 3x_1x_2^2$.`,
    hint: `$A = (x_1 + x_2)(x_1^2 - x_1x_2 + x_2^2) - 3x_1x_2(x_1 + x_2) = (x_1 + x_2)^3 - 6x_1x_2(x_1 + x_2)$.`,
    solution: `**a)** $\\Delta = (-2)^2 - 4 \\cdot 3 \\cdot (-2) = 28 > 0 \\implies$ phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo Viète: $x_1 + x_2 = \\dfrac{2}{3}$, $x_1x_2 = -\\dfrac{2}{3}$.

$x_1^2 + x_2^2 = \\left(\\dfrac{2}{3}\\right)^2 - 2\\left(-\\dfrac{2}{3}\\right) = \\dfrac{16}{9}$.

$$A = \\dfrac{2}{3}\\left(\\dfrac{16}{9} + \\dfrac{2}{3}\\right) - 3\\left(-\\dfrac{2}{3}\\right)\\cdot\\dfrac{2}{3} = \\dfrac{44}{27} + \\dfrac{4}{3} = \\dfrac{80}{27}$$

**Đáp số:** $A = \\dfrac{80}{27}$.`,
  },
  {
    id: "toan-c4d1-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 4 – Đề 1 · Bài 3",
    prompt: `Có $6$ tấm bìa giống nhau được đánh số từ $1$ đến $6$ (trên mỗi tấm bìa được ghi đúng một chữ số). Chọn ngẫu nhiên đồng thời $4$ tấm bìa, xem số ghi trên các tấm bìa và sắp xếp chúng theo thứ tự từ nhỏ đến lớn, từ đó thu được kết quả là một số có $4$ chữ số dạng $\\overline{abcd}$, trong đó $a < b < c < d$. Tính xác suất số thu được là số có chữ số cuối lớn hơn chữ số đầu $3$ đơn vị.`,
    hint: `Số cách chọn $4$ tấm từ $6$ tấm là $15$. Với $d = a + 3$, chỉ có $3$ bộ: $(1,2,3,4), (2,3,4,5), (3,4,5,6)$.`,
    solution: `Chọn đồng thời $4$ tấm bìa từ $6$ tấm bìa, số kết quả có thể là $n(\\Omega) = \\dfrac{6 \\cdot 5 \\cdot 4 \\cdot 3}{4 \\cdot 3 \\cdot 2 \\cdot 1} = 15$.

Biến cố $A$: "Chữ số cuối lớn hơn chữ số đầu $3$ đơn vị" ($d = a + 3$):
- $a = 1 \\implies d = 4 \\implies 1234$
- $a = 2 \\implies d = 5 \\implies 2345$
- $a = 3 \\implies d = 6 \\implies 3456$

Suy ra $n(A) = 3$.

$$P(A) = \\dfrac{3}{15} = \\dfrac{1}{5}$$`,
  },
  {
    id: "toan-c4d1-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 1 · Bài 4",
    prompt: `Bác An sở hữu một mảnh đất hình chữ nhật. Bác quyết định chia mảnh đất này thành hai khu vực: một khu vực làm hồ nuôi cá hình chữ nhật và một khu vực trồng cây ăn quả hình vuông, như hình vẽ bên dưới. Khu đất có chiều rộng tổng thể là $x$ (mét), chiều dài tổng thể là $y$ (mét). Bác An đã thiết kế sao cho diện tích khu đất làm hồ nuôi cá bằng $4$ lần diện tích khu đất trồng cây ăn quả và phần đường đi xung quanh hồ cá với các lối nhỏ đi qua đỉnh hình vuông đất trồng cây ăn quả đều bằng $1$ (mét). Sau khi thiết kế hai khu vực trên, phần đất còn lại bác sẽ lát gạch toàn bộ để đi lại.

a) Viết biểu thức tính diện tích ($S$) theo $x$ và $y$ của phần đất dùng để lát gạch.

b) Biết diện tích đất dùng để lát gạch là $50\\text{ m}^2$. Tính chiều dài $y$ (m) của khu đất.`,
    promptImages: ["/math/c4-d1-b4.png"],
    hint: `Đường chéo hình vuông trồng cây là $x - 2 \\implies S_{\\text{cây}} = \\dfrac{(x - 2)^2}{2}$, $S_{\\text{cá}} = 2(x - 2)^2$. Từ kích thước hồ cá suy ra $y = 3x - 3$.`,
    solution: `**a)** Đường chéo hình vuông trồng cây là $d = x - 2$ (m) $\\implies S_{\\text{cây}} = \\dfrac{(x - 2)^2}{2}\\text{ (m}^2)$.

Diện tích hồ cá: $S_{\\text{cá}} = 4 \\cdot \\dfrac{(x - 2)^2}{2} = 2(x - 2)^2\\text{ (m}^2)$.

Diện tích phần lát gạch:
$$S = xy - 2(x - 2)^2 - \\dfrac{(x - 2)^2}{2} = xy - \\dfrac{5(x - 2)^2}{2}\\text{ (m}^2)$$

**b)** Hồ cá có chiều rộng $x - 2$ và chiều dài $y - 3 - (x - 2) = y - x - 1$.

Suy ra $(x - 2)(y - x - 1) = 2(x - 2)^2 \\implies y - x - 1 = 2x - 4 \\implies y = 3x - 3$ (do $x > 2$).

Thay vào $S = 50$:
$$x(3x - 3) - \\dfrac{5(x - 2)^2}{2} = 50 \\iff x^2 + 14x - 120 = 0 \\implies x = 6\\text{ (nhận)}$$

Khi đó $y = 3 \\cdot 6 - 3 = 15$ (m).`,
  },
  {
    id: "toan-c4d1-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 1 · Bài 5",
    prompt: `Một hồ cá có hình dạng là một phần của hình cầu tâm $O$. Hồ cá được đặt trên một giá đỡ như hình vẽ. Người ta đo được đường kính của miệng hồ là $AB = 60$ cm. Khoảng cách từ miệng hồ đến vị trí sâu nhất là $IT = 90$ cm.

a) Tính bán kính $R$ của mặt cầu tạo nên hồ cá.

b) Người ta rót nước vào hồ sao cho mặt nước cách miệng hồ $40$ cm. Tính thể tích nước rót vào (kết quả làm tròn đến chữ số thập phân thứ nhất, đơn vị lít). Biết $V_{\\text{cầu}} = \\dfrac{4}{3}\\pi R^3$.`,
    promptImages: ["/math/c4-d1-b5.png"],
    hint: `Pythagore trong $\\triangle OIA$: $R^2 = (90 - R)^2 + 30^2$. Khi mực nước cách miệng $40$ cm, chiều cao nước là $50$ cm $= R$ (nửa hình cầu).`,
    solution: `**a)** $I$ là trung điểm $AB \\implies IA = 30$ cm. Ta có $OI = 90 - R$.

Trong $\\triangle OIA$ vuông tại $I$:
$$R^2 = (90 - R)^2 + 30^2 \\iff 180R = 9000 \\iff R = 50\\text{ (cm)}$$

**b)** Chiều cao nước từ đáy lên là $90 - 40 = 50$ cm $= R$, nên phần nước tạo thành một nửa hình cầu bán kính $R = 50$ cm.

Thể tích nước rót vào:
$$V = \\dfrac{1}{2} \\cdot \\dfrac{4}{3}\\pi \\cdot 50^3 = \\dfrac{250\\,000\\pi}{3}\\text{ (cm}^3) = \\dfrac{250\\pi}{3} \\approx 261,8\\text{ (lít)}$$`,
  },
  {
    id: "toan-c4d1-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 1 · Bài 6",
    prompt: `Một nhà máy sản xuất nhiên liệu sinh học bằng cách pha hai nguyên liệu là chất $A$ và chất $B$ với nhau. Hiện tại, trong kho có $135$ lít chất $A$ và $615$ lít chất $B$. Để tạo ra nhiên liệu loại I thì tỉ lệ chất $A$ và chất $B$ là $1 : 9$. Để tạo ra nhiên liệu loại II thì tỉ lệ chất $A$ và chất $B$ là $1 : 3$. Hỏi nếu sử dụng hết chất $A$ và chất $B$ thì có thể sản xuất được bao nhiêu lít nhiên liệu loại I và bao nhiêu lít nhiên liệu loại II?`,
    hint: `Loại I chứa $\\dfrac{1}{10}$ chất $A$, $\\dfrac{9}{10}$ chất $B$. Loại II chứa $\\dfrac{1}{4}$ chất $A$, $\\dfrac{3}{4}$ chất $B$.`,
    solution: `Gọi $x, y$ (lít) lần lượt là số lít nhiên liệu loại I và loại II sản xuất được ($x, y > 0$).

Ta có hệ phương trình:
$$\\begin{cases} \\dfrac{1}{10}x + \\dfrac{1}{4}y = 135 \\\\ \\dfrac{9}{10}x + \\dfrac{3}{4}y = 615 \\end{cases} \\implies \\begin{cases} x = 350 \\\\ y = 400 \\end{cases}$$

**Đáp số:** $350$ lít loại I và $400$ lít loại II.`,
  },
  {
    id: "toan-c4d1-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 4 – Đề 1 · Bài 7",
    prompt: `Cho đường tròn $(O)$ có $AB$ là dây không qua tâm. Gọi $H$ là trung điểm của $AB$. Tiếp tuyến tại $A$ của đường tròn $(O)$ cắt tia $OH$ tại $K$.

a) Chứng minh: $\\widehat{KBO} = 90^\\circ$ và $KAOB$ là tứ giác nội tiếp.

b) Kẻ đường kính $AC$ của đường tròn $(O)$. Chứng minh: $OH \\cdot OK = OC^2$, từ đó suy ra $\\widehat{OCH} = \\widehat{OKC}$.

c) Tiếp tuyến tại $C$ của đường tròn $(O)$ cắt tia $AB$ tại $E$. Gọi $I$ là giao điểm của $OE$ và $KC$. Tính bán kính đường tròn ngoại tiếp tứ giác $KHIE$ biết $\\widehat{KAB} = 70^\\circ$ và $HI = 6$ cm (kết quả làm tròn đến hàng phần trăm).`,
    hint: `c) Chứng minh $KC \\perp OE$ tại $I$, tứ giác $KHIE$ nội tiếp đường tròn đường kính $KE$, $\\triangle OIH \\backsim \\triangle OKE$.`,
    solution: `**a)** $\\triangle KAO = \\triangle KBO$ (c-g-c) $\\implies \\widehat{KBO} = \\widehat{KAO} = 90^\\circ$.

Suy ra $4$ điểm $K, A, O, B$ cùng thuộc đường tròn đường kính $OK$, nên tứ giác $KAOB$ nội tiếp.

**b)** $\\triangle OHA \\backsim \\triangle OAK$ (g-g) $\\implies OH \\cdot OK = OA^2 = OC^2 \\implies \\triangle OHC \\backsim \\triangle OCK$ (c-g-c) $\\implies \\widehat{OCH} = \\widehat{OKC}$.

**c)** Tứ giác $OHCE$ nội tiếp đường tròn đường kính $OE \\implies \\widehat{OEH} = \\widehat{OCH} = \\widehat{OKC}$.

Suy ra $\\triangle OIK \\backsim \\triangle OHE$ (g-g) $\\implies \\widehat{OIK} = \\widehat{OHE} = 90^\\circ \\implies KC \\perp OE$ tại $I$.

Tứ giác $KHIE$ có $\\widehat{KHE} = \\widehat{KIE} = 90^\\circ$ nên nội tiếp đường tròn đường kính $KE$, bán kính $r = \\dfrac{KE}{2}$.

Ta có $\\widehat{AOH} = \\widehat{KAB} = 70^\\circ \\implies OH = R\\cos 70^\\circ$, $AH = R\\sin 70^\\circ$.

Kẻ $CD \\perp OH \\implies HC = R\\sqrt{\\sin^2 70^\\circ + 4\\cos^2 70^\\circ}$.

Từ $\\triangle AHC \\backsim \\triangle AOE \\implies OE = \\dfrac{HC \\cdot AO}{AH} = \\dfrac{R\\sqrt{\\sin^2 70^\\circ + 4\\cos^2 70^\\circ}}{\\sin 70^\\circ}$.

Từ $\\triangle OIH \\backsim \\triangle OKE \\implies r = \\dfrac{KE}{2} = \\dfrac{HI}{2} \\cdot \\dfrac{OE}{OH} = 3 \\cdot \\dfrac{\\sqrt{\\sin^2 70^\\circ + 4\\cos^2 70^\\circ}}{\\sin 70^\\circ \\cos 70^\\circ} \\approx 10,85$ (cm).`,
  },

  // ==================== CỤM 4 - ĐỀ 2 ====================
  {
    id: "toan-c4d2-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 4 – Đề 2 · Bài 1",
    prompt: `Cho hàm số $y = \\dfrac{x^2}{2}$ có đồ thị là Parabol $(P)$.

a) Vẽ đồ thị $(P)$ trên mặt phẳng tọa độ $Oxy$.

b) Tìm tọa độ các điểm thuộc $(P)$ có tung độ gấp đôi hoành độ.`,
    hint: `Thay $y = 2x$ vào $y = \\dfrac{x^2}{2}$.`,
    solutionImage: "/math/c4-d2-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = \\dfrac{x^2}{2}$ (xem hình gốc phía trên).

**b)** Ta có $\\dfrac{x^2}{2} = 2x \\iff x = 0$ hoặc $x = 4$.

**Đáp số:** $(0; 0)$ và $(4; 8)$.`,
  },
  {
    id: "toan-c4d2-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 2 · Bài 2",
    prompt: `Cho phương trình: $2025x^2 + 2025x - 2 = 0$.

a) Chứng minh phương trình đã cho có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, hãy tính giá trị biểu thức:
$$T = \\dfrac{(x_1 + x_2)^{2026}}{\\sqrt{\\dfrac{1}{4}(x_1 - x_2)^2 + \\dfrac{2027}{8}x_1x_2}}$$`,
    hint: `Biến đổi $(x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1x_2$.`,
    solution: `**a)** $\\Delta = 2025^2 - 4 \\cdot 2025 \\cdot (-2) > 0 \\implies$ phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo Viète: $x_1 + x_2 = -1$, $x_1x_2 = -\\dfrac{2}{2025}$.

Biểu thức dưới dấu căn ở mẫu:
$$\\dfrac{1}{4}[(x_1+x_2)^2 - 4x_1x_2] + \\dfrac{2027}{8}x_1x_2 = \\dfrac{1}{4}(x_1+x_2)^2 + \\dfrac{2019}{8}x_1x_2 = \\dfrac{1}{4} - \\dfrac{2019}{4 \\cdot 2025} = \\dfrac{6}{4 \\cdot 2025} = \\dfrac{1}{1350}$$

Do đó:
$$T = \\dfrac{(-1)^{2026}}{\\sqrt{\\frac{1}{1350}}} = \\sqrt{1350} = 15\\sqrt{6}$$`,
  },
  {
    id: "toan-c4d2-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 4 – Đề 2 · Bài 3",
    prompt: `Số lượng huy chương Vàng, Bạc và Đồng của $10$ quốc gia tham dự SEA Games 33 được thống kê trong bảng sau:

a) Tỉ lệ phần trăm số huy chương Vàng của Việt Nam so với tổng số huy chương Vàng của $10$ quốc gia trong bảng là bao nhiêu? Kết quả làm tròn đến hàng phần mười.

b) Tính tổng số huy chương Vàng, Bạc, Đồng của mỗi quốc gia.

c) Trong $10$ quốc gia ở bảng trên, chọn ngẫu nhiên $1$ quốc gia (mỗi quốc gia được chọn với xác suất như nhau), tính xác suất để quốc gia được chọn có tổng số huy chương Vàng, Bạc, Đồng lớn hơn giá trị trung bình của tổng số huy chương của $10$ quốc gia.`,
    promptImages: ["/math/c4-d2-b3.png"],
    hint: `Tổng huy chương Vàng $= 576$. Tổng huy chương của $10$ nước $= 1949 \\implies$ trung bình $= 194,9$.`,
    solution: `**a)** Tổng số huy chương Vàng: $233 + 91 + 87 + 57 + 52 + 50 + 3 + 2 + 1 + 0 = 576$.

Tỉ lệ của Việt Nam: $\\dfrac{87}{576} \\cdot 100\\% \\approx 15,1\\%$.

**b)** Tổng số huy chương từng quốc gia:
Thái Lan: $499$; Indonesia: $333$; Việt Nam: $278$; Malaysia: $231$; Singapore: $202$; Philippines: $277$; Myanmar: $73$; Lào: $39$; Brunei: $9$; Timor-Leste: $8$.

**c)** Trung bình tổng số huy chương: $\\dfrac{1949}{10} = 194,9$.

Có $6$ quốc gia lớn hơn $194,9$ (Thái Lan, Indonesia, Việt Nam, Malaysia, Singapore, Philippines) $\\implies P = \\dfrac{6}{10} = \\dfrac{3}{5}$.`,
  },
  {
    id: "toan-c4d2-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 2 · Bài 4",
    prompt: `Một khu vườn hình chữ nhật có chiều dài $8a$ (m) và chiều rộng $6a$ (m) với $a > 0$, bác Hai xây một ao cá hình thoi, trong đó bốn đỉnh của hình thoi lần lượt là trung điểm các cạnh của khu vườn, phần đất còn lại bác trồng cỏ nhung như hình vẽ bên.

a) Tìm $a$ khi biết chu vi của ao cá hình thoi là $100$ mét.

b) Biết chi phí trồng cỏ nhung là $65$ nghìn đồng cho mỗi mét vuông. Tính số tiền (triệu đồng) bác Hai cần trả để trồng cỏ nhung.`,
    promptImages: ["/math/c4-d2-b4.png"],
    hint: `Cạnh hình thoi là $\\sqrt{(4a)^2 + (3a)^2} = 5a$. Diện tích ao cá hình thoi bằng nửa diện tích hình chữ nhật.`,
    solution: `**a)** Nửa hai cạnh hình chữ nhật là $4a$ và $3a \\implies$ cạnh hình thoi là $\\sqrt{(4a)^2 + (3a)^2} = 5a$ (m).

Chu vi ao cá: $4 \\cdot 5a = 20a = 100 \\implies a = 5$.

**b)** Diện tích trồng cỏ nhung: $S = 8a \\cdot 6a - \\dfrac{1}{2} \\cdot 8a \\cdot 6a = 24a^2$.

Với $a = 5 \\implies S = 24 \\cdot 25 = 600\\text{ (m}^2)$.

Chi phí trồng cỏ: $600 \\cdot 65\\,000 = 39\\,000\\,000$ đồng $= 39$ triệu đồng.`,
  },
  {
    id: "toan-c4d2-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 2 · Bài 5",
    prompt: `Một cái lon hình trụ có đường kính $d = 2,9$ dm chứa một lượng nước sao cho khi nhúng một quả cầu chạm đáy lon thì nước vừa ngập quả cầu. Biết rằng quả cầu không thấm nước và khi đặt vào vừa khít cái lon.

a) Tính thể tích của quả cầu theo đơn vị $\\text{dm}^3$, kết quả làm tròn đến hàng phần trăm.

b) Tính chiều cao theo đơn vị dm của mực nước trong lon trước khi quả cầu được nhúng vào.`,
    promptImages: ["/math/c4-d2-b5.png"],
    hint: `Nước vừa ngập quả cầu nên chiều cao mực nước lúc sau bằng $2R$. $V_{\\text{nước}} = \\pi R^2 (2R) - \\dfrac{4}{3}\\pi R^3 = \\dfrac{2}{3}\\pi R^3$.`,
    solution: `**a)** Bán kính quả cầu $R = \\dfrac{2,9}{2} = 1,45$ (dm).

Thể tích quả cầu: $V_{\\text{cầu}} = \\dfrac{4}{3}\\pi (1,45)^3 \\approx 12,77\\text{ (dm}^3)$.

**b)** Thể tích nước ban đầu:
$$V_{\\text{nước}} = \\pi R^2 (2R) - \\dfrac{4}{3}\\pi R^3 = \\dfrac{2}{3}\\pi R^3$$

Chiều cao mực nước ban đầu $h_0$:
$$\\pi R^2 h_0 = \\dfrac{2}{3}\\pi R^3 \\implies h_0 = \\dfrac{2}{3}R = \\dfrac{2}{3} \\cdot 1,45 \\approx 0,97\\text{ (dm)}$$`,
  },
  {
    id: "toan-c4d2-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 2 · Bài 6",
    prompt: `Hằng ngày, một chiếc thuyền đi xuôi dòng từ $A$ đến $B$ rồi trở về $A$ ngay sau đó. Một hôm, do công việc khẩn cấp nên vận tốc riêng của thuyền tăng lên gấp đôi thì thời gian đi từ $A$ đến $B$ rồi trở về $A$ ngay chỉ còn bằng $40\\%$ so với thời gian thường lệ hằng ngày. Tính tỉ số vận tốc riêng của thuyền trong mỗi chuyến đi ngày thường so với vận tốc của dòng nước.`,
    hint: `Gọi $v_t > v_n > 0$ là vận tốc riêng ngày thường của thuyền và vận tốc dòng nước, $S = AB$. Lập biểu thức $t_2 = 0,4 t_1$.`,
    solution: `Gọi $v_t$ là vận tốc riêng của thuyền ngày thường, $v_n$ là vận tốc dòng nước ($v_t > v_n > 0$), và $S = AB > 0$.

Thời gian đi và về ngày thường:
$$t_1 = \\dfrac{S}{v_t + v_n} + \\dfrac{S}{v_t - v_n} = \\dfrac{2 S v_t}{v_t^2 - v_n^2}$$

Khi vận tốc riêng tăng gấp đôi thành $2v_t$, thời gian đi và về:
$$t_2 = \\dfrac{S}{2v_t + v_n} + \\dfrac{S}{2v_t - v_n} = \\dfrac{4 S v_t}{4v_t^2 - v_n^2}$$

Theo đề bài, $t_2 = 40\\% \\cdot t_1 = \\dfrac{2}{5}t_1$:
$$\\dfrac{4 S v_t}{4v_t^2 - v_n^2} = \\dfrac{2}{5} \\cdot \\dfrac{2 S v_t}{v_t^2 - v_n^2}$$

Chia hai vế cho $4 S v_t > 0$:
$$\\dfrac{1}{4v_t^2 - v_n^2} = \\dfrac{1}{5(v_t^2 - v_n^2)} \\iff 5v_t^2 - 5v_n^2 = 4v_t^2 - v_n^2 \\iff v_t^2 = 4v_n^2 \\implies \\dfrac{v_t}{v_n} = 2$$

**Đáp số:** Tỉ số là $2$.`,
  },
  {
    id: "toan-c4d2-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 4 – Đề 2 · Bài 7",
    prompt: `Từ một điểm $A$ nằm ngoài $(O; R)$, kẻ hai tiếp tuyến $AB, AC$ với đường tròn ($B, C$ là hai tiếp điểm). Vẽ đường kính $BS$ của đường tròn $(O)$. Đoạn thẳng $OA$ cắt $(O)$ tại $I$.

a) Chứng minh: $OA$ vuông góc với $BC$ tại $H$ và $BC^2 = 2 \\cdot SC \\cdot HA$.

b) Gọi $r$ là bán kính của đường tròn nội tiếp tam giác $ABC$. Tính độ dài đoạn thẳng $CS$ theo $R$ và $r$.

c) Vẽ $HD$ vuông góc với $AB$ tại $D$. Lấy $F$ là trung điểm của $OB$, gọi $E$ là giao điểm của $AF$ với $CD$. Chứng minh: bốn điểm $C, H, E, A$ cùng thuộc một đường tròn.`,
    hint: `b) $I$ là tâm đường tròn nội tiếp $\\triangle ABC \\implies IH = r \\implies OH = R - r$, mà $CS = 2OH$. c) Chứng minh $\\triangle ABF \\backsim \\triangle CKD \\implies AF \\perp CD$ tại $E$.`,
    solution: `**a)** $OA$ là trung trực $BC \\implies OA \\perp BC$ tại $H$ ($H$ là trung điểm $BC$).

$OH$ là đường trung bình $\\triangle SBC \\implies SC = 2OH$.

$\\triangle ABH \\backsim \\triangle BOH$ (g-g) $\\implies BH^2 = AH \\cdot OH \\implies BC^2 = 4BH^2 = 2HA \\cdot (2OH) = 2 \\cdot SC \\cdot HA$.

**b)** Ta có $\\widehat{ACI} = 90^\\circ - \\widehat{OCI} = 90^\\circ - \\widehat{OIC} = \\widehat{HCI} \\implies CI$ là phân giác $\\widehat{ACB}$, mà $AI$ là phân giác $\\widehat{BAC}$ nên $I$ là tâm đường tròn nội tiếp $\\triangle ABC$.

Vì $IH \\perp BC$ nên $IH = r \\implies OH = R - r \\implies CS = 2OH = 2(R - r)$.

**c)** Kẻ $CK \\perp AB$ tại $K \\implies HD \\parallel CK \\implies D$ là trung điểm $BK$.

$\\triangle ABO \\backsim \\triangle CKB$ (g-g) $\\implies \\dfrac{AB}{CK} = \\dfrac{BO}{KB} = \\dfrac{2BF}{2KD} = \\dfrac{BF}{KD}$.

Suy ra $\\triangle ABF \\backsim \\triangle CKD$ (c-g-c) $\\implies \\widehat{BFA} = \\widehat{CDK} \\implies AF \\perp CD$ tại $E$.

Suy ra $\\widehat{AEC} = \\widehat{AHC} = 90^\\circ$, nên $4$ điểm $C, H, E, A$ cùng thuộc đường tròn đường kính $AC$.`,
  },

  // ==================== CỤM 4 - ĐỀ 3 ====================
  {
    id: "toan-c4d3-b1",
    subject: "toan",
    category: "bai_1",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 4 – Đề 3 · Bài 1",
    prompt: `Cho hàm số $(P): y = -\\dfrac{x^2}{4}$.

a) Vẽ đồ thị $(P)$ của hàm số trên.

b) Tìm những điểm $M$ thuộc đồ thị $(P)$ có tung độ bằng $2$ lần hoành độ.`,
    hint: `Thay $y = 2x$ vào $y = -\\dfrac{x^2}{4}$.`,
    solutionImage: "/math/c4-d3-b1-sol.png",
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = -\\dfrac{x^2}{4}$ (xem hình gốc phía trên).

**b)** Ta có $2x = -\\dfrac{x^2}{4} \\iff \\dfrac{x^2}{4} + 2x = 0 \\iff x = 0$ hoặc $x = -8$.

**Đáp số:** $(0; 0)$ và $(-8; -16)$.`,
  },
  {
    id: "toan-c4d3-b2",
    subject: "toan",
    category: "bai_2",
    difficulty: "easy",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 3 · Bài 2",
    prompt: `Cho phương trình bậc hai $\\sqrt{3}x^2 - 2x - \\sqrt{3} = 0$.

a) Chứng minh phương trình trên có hai nghiệm phân biệt $x_1, x_2$.

b) Không giải phương trình, tính giá trị của biểu thức: $C = 2\\sqrt{3}x_1 - x_1^2 - x_2^2 - \\sqrt{3}(x_1 - x_2)$.`,
    hint: `Rút gọn $C = \\sqrt{3}(x_1 + x_2) - (x_1^2 + x_2^2)$.`,
    solution: `**a)** $\\Delta = (-2)^2 - 4\\sqrt{3}(-\\sqrt{3}) = 4 + 12 = 16 > 0 \\implies$ phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo Viète: $x_1 + x_2 = \\dfrac{2}{\\sqrt{3}}$, $x_1x_2 = -1$.

$x_1^2 + x_2^2 = \\left(\\dfrac{2}{\\sqrt{3}}\\right)^2 - 2(-1) = \\dfrac{10}{3}$.

$$C = \\sqrt{3}(x_1 + x_2) - (x_1^2 + x_2^2) = \\sqrt{3} \\cdot \\dfrac{2}{\\sqrt{3}} - \\dfrac{10}{3} = 2 - \\dfrac{10}{3} = -\\dfrac{4}{3}$$

**Đáp số:** $C = -\\dfrac{4}{3}$.`,
  },
  {
    id: "toan-c4d3-b3",
    subject: "toan",
    category: "bai_3",
    difficulty: "easy",
    qtype: "essay",
    points: 1.5,
    sourceLabel: "Cụm 4 – Đề 3 · Bài 3",
    prompt: `Biểu đồ cột kép ở hình dưới biểu diễn số học sinh nam và số học sinh nữ của lớp 9A có sở thích chơi một số môn thể thao: bóng đá, bóng rổ, bơi.

a) Tính số học sinh của lớp 9A.

b) Biết rằng mỗi học sinh chỉ nêu một môn thể thao yêu thích. Chọn ngẫu nhiên một học sinh của lớp 9A. Tính xác suất của biến cố $B$: "Học sinh được chọn là nữ và không thích bơi".`,
    promptImages: ["/math/c4-d3-b3.png"],
    hint: `Cộng tất cả các cột Nam và Nữ: Nam $= 12 + 4 + 5 = 21$, Nữ $= 10 + 5 + 6 = 21$.`,
    solution: `**a)** Số học sinh lớp 9A: $(12 + 4 + 5) + (10 + 5 + 6) = 21 + 21 = 42$ (học sinh).

**b)** Số học sinh nữ không thích bơi (thích bóng đá hoặc bóng rổ): $10 + 5 = 15$.

$$P(B) = \\dfrac{15}{42} = \\dfrac{5}{14}$$`,
  },
  {
    id: "toan-c4d3-b4",
    subject: "toan",
    category: "bai_4",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 3 · Bài 4",
    prompt: `Trong cuộc thi Khéo tay kĩ thuật năm 2025, nhóm bạn Tường Nguyên muốn đăng kí dự thi ở lĩnh vực Thiết kế mô hình nông nghiệp 4.0. Bước đầu, nhóm bạn lên ý tưởng và phác thảo khu vườn lên tấm bìa hình chữ nhật có chiều dài $3$ m và chiều rộng $2$ m. Nhóm làm một hệ thống phun sương có hình dạng như hình vẽ, với các đặc điểm sau:
- Hệ thống có $1$ phần chạy dọc theo chiều dài của mảnh đất và $1$ phần nằm chính giữa khu vườn có độ rộng là $x$ mét.
- Phần cuối của hệ thống được thiết kế là một hình thang cân. Phần còn lại dùng để trồng rau thủy canh.

a) Hãy biểu diễn diện tích của phần hệ thống phun sương theo $x$.

b) Nếu $x = 0,6$ thì diện tích phần trồng rau là bao nhiêu?`,
    promptImages: ["/math/c4-d3-b4.png"],
    hint: `Chia hệ thống thành 3 phần: dải dọc ($3x$), dải giữa ($x(2 - 2x)$), và hình thang cân đáy lớn $2$, đáy nhỏ $x$, chiều cao $x$.`,
    solution: `**a)** Diện tích dải chạy dọc: $3x\\text{ (m}^2)$.

Diện tích phần hình thang cân (đáy lớn $2$ m, đáy nhỏ $x$ m, chiều cao $x$ m): $\\dfrac{(2 + x)x}{2} = x + 0,5x^2\\text{ (m}^2)$.

Diện tích phần chính giữa: $x(2 - 2x) = 2x - 2x^2\\text{ (m}^2)$.

Tổng diện tích hệ thống phun sương:
$$S_{\\text{HT}} = 3x + (x + 0,5x^2) + (2x - 2x^2) = -1,5x^2 + 6x\\text{ (m}^2)$$

**b)** Diện tích trồng rau: $S_{\\text{rau}} = 3 \\cdot 2 - (-1,5x^2 + 6x) = 1,5x^2 - 6x + 6$.

Với $x = 0,6 \\implies S_{\\text{rau}} = 1,5(0,6)^2 - 6(0,6) + 6 = 2,94\\text{ (m}^2)$.`,
  },
  {
    id: "toan-c4d3-b5",
    subject: "toan",
    category: "bai_5",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 3 · Bài 5",
    prompt: `Gia đình bác Bình có một bồn nước hình trụ có đường kính đáy là $1,6$ m và chiều cao là $2,3$ m.

a) Tính thể tích của bồn nước hình trụ.

b) Để đảm bảo luôn có nước sử dụng và nước không bị tràn ra ngoài khi bơm, bác Bình gắn một phao điện bơm nước tự động vào nắp của bồn nước. Khi mực nước trong bồn chỉ còn $20\\%$ dung tích của bồn thì phao sẽ tự động khởi động máy bơm để nước chảy vào bồn. Khi nước chảy còn cách nắp bồn $10$ cm thì phao sẽ tự động ngắt điện máy bơm không cho nước chảy vào bồn. Công suất của máy bơm là $1\\,086$ lít/giờ. Hỏi trong quá trình đang sử dụng, tính thời gian từ lúc máy bơm tự bật đến lúc máy bơm ngắt điện (kết quả làm tròn đến phút; lấy $\\pi \\approx 3,14$).`,
    promptImages: ["/math/c4-d3-b5.png"],
    hint: `Đổi $10\\text{ cm} = 0,1\\text{ m} \\implies h_2 = 2,2\\text{ m}$. Tính $V_{\\text{bơm}} = V_2 - 0,2V$ rồi đổi sang lít.`,
    solution: `**a)** Bán kính đáy $r = 1,6 : 2 = 0,8$ (m).

Thể tích bồn nước: $V = 3,14 \\cdot 0,8^2 \\cdot 2,3 = 4,62208\\text{ (m}^3)$.

**b)** Lượng nước khi còn $20\\%$: $V_1 = 0,2 \\cdot 4,62208 = 0,924416\\text{ (m}^3)$.

Lượng nước khi cách nắp $10$ cm ($h_2 = 2,3 - 0,1 = 2,2$ m): $V_2 = 3,14 \\cdot 0,8^2 \\cdot 2,2 = 4,42112\\text{ (m}^3)$.

Lượng nước cần bơm: $V_{\\text{bơm}} = 4,42112 - 0,924416 = 3,496704\\text{ (m}^3) = 3496,704$ lít.

Thời gian bơm: $t = \\dfrac{3496,704}{1086} \\cdot 60 \\approx 193$ (phút).`,
  },
  {
    id: "toan-c4d3-b6",
    subject: "toan",
    category: "bai_6",
    difficulty: "medium",
    qtype: "essay",
    points: 1.0,
    sourceLabel: "Cụm 4 – Đề 3 · Bài 6",
    prompt: `Trọng và Quốc chạy bộ trong khuôn viên có hình tam giác vuông cân tại $A$, $AB = AC = a$ (m). Từ đỉnh $A$, hai bạn Trọng và Quốc cùng lúc bắt đầu chạy bộ dọc theo các cạnh của tam giác với vận tốc không đổi nhưng theo hai chiều ngược nhau: Trọng chạy theo chiều $A \\to B \\to C \\to A$; Quốc chạy theo chiều $A \\to C \\to B \\to A$. Biết rằng:
- Lần gặp nhau thứ nhất, hai bạn gặp nhau tại điểm $M$ trên cạnh $BC$, với $BM = 600$ m.
- Sau đó, hai bạn gặp nhau lần thứ hai tại điểm $N$ trên cạnh $AB$, với $AN = 200$ m.

Gọi $x, y$ (km/h) lần lượt là vận tốc của Trọng và Quốc.

a) Chứng minh rằng: $\\dfrac{x}{y} = \\dfrac{AB + BM}{AC + CM}$.

b) Tính độ dài các cạnh của khuôn viên đó (kết quả làm tròn đến hàng đơn vị).`,
    promptImages: ["/math/c4-d3-b6.png"],
    hint: `Trong cùng khoảng thời gian từ lần gặp $1$ đến lần gặp $2$, tỉ số vận tốc cũng bằng tỉ số quãng đường chạy tiếp.`,
    solution: `**a)** Gọi $t_1$ là thời gian từ lúc xuất phát đến lúc gặp nhau lần đầu tại $M$.

Quãng đường Trọng chạy: $x t_1 = AB + BM$; quãng đường Quốc chạy: $y t_1 = AC + CM$.

Suy ra $\\dfrac{x}{y} = \\dfrac{AB + BM}{AC + CM}$.

**b)** Ta có $BC = a\\sqrt{2}$, $CM = a\\sqrt{2} - 600$.

Từ lần gặp $1$ đến lần gặp $2$: Trọng chạy $MC + CA + AN = a\\sqrt{2} + a - 400$; Quốc chạy $MB + BN = a + 400$.

Suy ra:
$$\\dfrac{a + 600}{a + a\\sqrt{2} - 600} = \\dfrac{a\\sqrt{2} + a - 400}{a + 400}$$

Giải phương trình thu được $a = 500\\sqrt{2} \\approx 707$ (m).

**Đáp số:** $AB = AC \\approx 707$ m; $BC = 1000$ m.`,
  },
  {
    id: "toan-c4d3-b7",
    subject: "toan",
    category: "bai_7",
    difficulty: "hard",
    qtype: "essay",
    points: 3.0,
    sourceLabel: "Cụm 4 – Đề 3 · Bài 7",
    prompt: `Cho đường tròn $(O; R)$ đường kính $AB = 2R$. Gọi $C$ là trung điểm $AO$, vẽ đường thẳng $Cx \\perp AB$ tại $C$ và cắt đường tròn $(O)$ tại $I$. Gọi $K$ là trung điểm $CI$, tia $AK$ cắt $(O)$ tại $M$. Đường thẳng $Cx$ cắt đường thẳng $BM$ tại $D$. Vẽ tiếp tuyến tại $M$ của $(O)$, tiếp tuyến này cắt $Cx$ tại $N$, tia $BK$ cắt $DA$ tại $H$.

a) Chứng minh: $4$ điểm $B, M, K, C$ cùng thuộc một đường tròn và $BH \\perp AD$.

b) Chứng minh: $NK = NM$ và $AK \\cdot AM = R^2$.

c) Tính diện tích $\\triangle ABD$ theo $R$.`,
    hint: `a) $K$ là trực tâm $\\triangle ABD$. c) Tính $CI = \\dfrac{R\\sqrt{3}}{2}$, $CK = \\dfrac{R\\sqrt{3}}{4}$, dùng $\\triangle ACK \\backsim \\triangle DCB$ để tính $DC$.`,
    solution: `**a)** $\\widehat{AMB} = 90^\\circ$ (chắn nửa đường tròn) $\\implies \\widehat{KMB} = \\widehat{KCB} = 90^\\circ \\implies 4$ điểm $B, M, K, C$ cùng thuộc đường tròn đường kính $KB$.

Trong $\\triangle ABD$, hai đường cao $DC$ và $AM$ cắt nhau tại $K \\implies K$ là trực tâm $\\implies BK \\perp AD \\implies BH \\perp AD$.

**b)** $\\widehat{NMK} = 90^\\circ - \\widehat{KMO} = 90^\\circ - \\widehat{MAO} = \\widehat{AKC} = \\widehat{NKM} \\implies \\triangle NKM$ cân tại $N \\implies NK = NM$.

$\\triangle ACK \\backsim \\triangle AMB$ (g-g) $\\implies AK \\cdot AM = AC \\cdot AB = \\dfrac{R}{2} \\cdot 2R = R^2$.

**c)** Trong $\\triangle OCI$ vuông tại $C$: $CI = \\sqrt{R^2 - \\left(\\dfrac{R}{2}\\right)^2} = \\dfrac{R\\sqrt{3}}{2} \\implies CK = \\dfrac{R\\sqrt{3}}{4}$.

$\\triangle ACK \\backsim \\triangle DCB$ (g-g) $\\implies DC = \\dfrac{AC \\cdot CB}{CK} = \\dfrac{\\frac{R}{2} \\cdot \\frac{3R}{2}}{\\frac{R\\sqrt{3}}{4}} = R\\sqrt{3}$.

$$S_{ABD} = \\dfrac{1}{2} \\cdot DC \\cdot AB = \\dfrac{1}{2} \\cdot R\\sqrt{3} \\cdot 2R = R^2\\sqrt{3}$$`,
  },
];
