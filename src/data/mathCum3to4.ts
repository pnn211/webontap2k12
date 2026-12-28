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
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = -\\dfrac{1}{2}x^2$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm $D$ có tung độ gấp đôi hoành độ nên $y = 2x$.

Ta có phương trình $2x = -\\dfrac{1}{2}x^2 \\iff \\dfrac{1}{2}x^2 + 2x = 0$.

Suy ra $x = 0$ hoặc $x = -4$.

Vì $D$ khác gốc tọa độ nên $x \\neq 0$, suy ra $x = -4$.

Với $x = -4$ suy ra $y = 2x = -8$.

Vậy tọa độ điểm cần tìm là $(-4; -8)$.`,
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
    solution: `**a)** Ta có $\\Delta = b^2 - 4ac = (-4)^2 - 4 \\cdot 1 \\cdot (-2) = 24 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Vi-ét, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = 4 \\\\ x_1x_2 = \\dfrac{c}{a} = -2 \\end{cases}$$

$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = 4^2 - 2 \\cdot (-2) = 20$$

Ta có:
$$A = \\dfrac{x_1^2}{x_2} + \\dfrac{x_2^2}{x_1} = \\dfrac{x_1^3 + x_2^3}{x_1x_2} = \\dfrac{(x_1 + x_2)(x_1^2 - x_1x_2 + x_2^2)}{x_1x_2} = \\dfrac{4 \\cdot (20 + 2)}{-2} = -44$$

Do đó $A = \\dfrac{88}{-2} = -44$.`,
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
    solution: `**a)** Tổng số học sinh là $2 + 4 + 6 + 8 + 10 = 30$ (học sinh).

Tổng số giờ tự học của cả nhóm là:
$$9 \\cdot 2 + 5 \\cdot 4 + 8 \\cdot 6 + 6 \\cdot 8 + 7 \\cdot 10 = 18 + 20 + 48 + 48 + 70 = 204\\text{ (giờ)}$$

Vậy số giờ tự học trung bình trong tuần của một học sinh là $\\dfrac{204}{30} = 6,8$ giờ.

**b)** Không gian mẫu có $n(\\Omega) = 30$ (học sinh).

Biến cố $M$: “số giờ tự học từ $8$ giờ trở lên” gồm các mức $9$ giờ (có $2$ học sinh) và $8$ giờ (có $6$ học sinh) nên:
$$n(M) = 2 + 6 = 8\\text{ (học sinh)}$$

Xác suất thực nghiệm của biến cố $M$ là $P(M) = \\dfrac{n(M)}{n(\\Omega)} = \\dfrac{8}{30} = \\dfrac{4}{15}$.

Vậy $P(M) = \\dfrac{4}{15}$.

**c)** Biến cố $N$: “số giờ tự học ít hơn $7$ giờ” gồm các mức $5$ giờ (có $4$ học sinh) và $6$ giờ (có $8$ học sinh) nên:
$$n(N) = 4 + 8 = 12\\text{ (học sinh)}$$

Xác suất thực nghiệm của biến cố $N$ là $P(N) = \\dfrac{n(N)}{n(\\Omega)} = \\dfrac{12}{30} = \\dfrac{2}{5}$.

Vậy $P(N) = \\dfrac{2}{5}$.`,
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
    solution: `**a)** Chu vi đường chạy gồm hai đoạn thẳng dài $y$ và một đường tròn đường kính $x$ (do ghép hai nửa hình tròn).

Vậy $P = 2y + \\pi x$.

**b)** Vì chiều dài gấp $1,5$ lần chiều rộng nên $y = 1,5x$.

Ta có $P = 2y + \\pi x = 2 \\cdot 1,5x + 3,14x = 6,14x$.

Mà $P = 314,16$ nên $6,14x = 314,16$. Suy ra $x = \\dfrac{314,16}{6,14} \\approx 51,17$ (m).

Khi đó $y = 1,5x \\approx 76,75$ (m).

Diện tích mặt sân gồm diện tích hình chữ nhật và diện tích hai nửa hình tròn (bằng một hình tròn bán kính $\\dfrac{x}{2}$):
$$S = xy + \\pi\\left(\\dfrac{x}{2}\\right)^2 = xy + \\dfrac{\\pi x^2}{4}$$

Thay $\\pi = 3,14$, $x = \\dfrac{314,16}{6,14}$, $y = 1,5x$ được $S \\approx 5982,07\\text{ (m}^2)$.

Tổng chi phí trải cỏ là $5982,07 \\cdot 250\\,000 \\approx 1\\,495\\,516\\,632,11$ (đồng).

Vậy tổng chi phí là $1\\,495\\,516\\,632,11$ đồng.`,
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
    solution: `**a)** Viên nến là hình cầu bán kính $R = 4$ cm. Hộp nhựa là hình trụ vừa khít nên có bán kính đáy $r = R = 4$ cm và chiều cao $h = 2R = 8$ cm.

Thể tích hộp nhựa hình trụ:
$$V_{\\text{trụ}} = \\pi r^2 h = \\pi \\cdot 4^2 \\cdot 8 = 128\\pi \\approx 128 \\cdot 3,14 = 401,92\\text{ cm}^3$$

Vậy $V_{\\text{trụ}} \\approx 401,92\\text{ cm}^3$.

Thể tích viên nến hình cầu:
$$V_{\\text{cầu}} = \\dfrac{4}{3}\\pi R^3 = \\dfrac{4}{3}\\pi \\cdot 4^3 = \\dfrac{256}{3}\\pi \\approx \\dfrac{256}{3} \\cdot 3,14 \\approx 267,95\\text{ cm}^3$$

Vậy $V_{\\text{cầu}} \\approx 267,95\\text{ cm}^3$.

**b)** Thể tích phần không gian trống cần đổ hạt sáp cho mỗi bộ là:
$$V_{\\text{trống}} = V_{\\text{trụ}} - V_{\\text{cầu}} \\approx 401,92 - 267,95 = 133,97\\text{ cm}^3$$

Với $100\\text{ cm}^3$ giá $15\\,000$ đồng nên $1\\text{ cm}^3$ giá $150$ đồng.

Chi phí hạt sáp cho $1$ bộ: $133,97 \\cdot 150 = 20\\,095,5$ (đồng).

Chi phí hạt sáp cho $500$ bộ: $500 \\cdot 20\\,095,5 = 10\\,047\\,750$ (đồng).

Vậy chi phí tiền mua hạt sáp màu để sản xuất $500$ bộ quà tặng là $10\\,047\\,750$ đồng.`,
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
    solution: `Gọi vận tốc xe thứ hai là $v$ (km/h) và thời gian xe thứ hai đi từ $A$ đến $B$ là $t$ (giờ), $t > \\dfrac{1}{2}$.

Khi đó quãng đường $AB$ là $S = vt$.

Xe thứ nhất đi $30$ phút đầu với vận tốc $1,2v$ nên đi được quãng đường:
$$S_1 = 1,2v \\cdot \\dfrac{1}{2} = 0,6v$$

Thời gian còn lại của xe thứ nhất là $t - \\dfrac{1}{2}$ (giờ), khi đó vận tốc chỉ còn bằng một nửa vận tốc xe thứ hai nên bằng $\\dfrac{v}{2}$.

Quãng đường còn lại xe thứ nhất đi được là $S_2 = \\dfrac{v}{2}\\left(t - \\dfrac{1}{2}\\right)$.

Vì hai xe đến $B$ cùng một lúc nên xe thứ nhất cũng đi quãng đường $AB$ trong thời gian $t$ giờ, do đó $S = S_1 + S_2$.

Suy ra $vt = 0,6v + \\dfrac{v}{2}\\left(t - \\dfrac{1}{2}\\right)$.

Chia hai vế cho $v \\neq 0$:
$$t = 0,6 + \\dfrac{1}{2}\\left(t - \\dfrac{1}{2}\\right) \\iff t = 0,6 + \\dfrac{t}{2} - \\dfrac{1}{4} \\iff t - \\dfrac{t}{2} = 0,35 \\iff \\dfrac{t}{2} = 0,35 \\iff t = 0,70\\text{ (giờ)}$$

Đổi ra phút: $0,70 \\cdot 60 = 42$ (phút).

Vậy thời gian xe thứ hai đi từ $A$ đến $B$ là $42$ phút.`,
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
    solutionImage: "/math/c3-d1-b7-sol.png",
    solution: `**a) Chứng minh $AC \\perp KC$ và $\\triangle ABD$ đồng dạng $\\triangle AKC$.**

Ta có $\\widehat{ACK} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AK$). Suy ra $AC \\perp KC$.

Xét $\\triangle ABD$ và $\\triangle AKC$:
$$\\begin{cases} \\widehat{ADB} = \\widehat{ACK} = 90^\\circ \\\\ \\widehat{ABD} = \\widehat{AKC}\\text{ (hai góc nội tiếp cùng chắn cung } AC\\text{)} \\end{cases} \\implies \\triangle ABD \\backsim \\triangle AKC\\text{ (g-g)}$$

**b) Chứng minh tứ giác $CDHE$ nội tiếp và $AH \\cdot AD = AE \\cdot AC$.**

$\\triangle HDC$ vuông tại $D$ ($AD$ là đường cao) suy ra $\\triangle HDC$ nội tiếp đường tròn đường kính $HC$. $(1)$

$\\triangle HEC$ vuông tại $E$ ($BE$ là đường cao) suy ra $\\triangle HEC$ nội tiếp đường tròn đường kính $HC$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $H, D, C, E$ cùng thuộc một đường tròn đường kính $HC$. Suy ra tứ giác $CDHE$ nội tiếp.

Xét $\\triangle AHE$ và $\\triangle ACD$:
$$\\begin{cases} \\widehat{DAC}\\text{ (góc chung)} \\\\ \\widehat{AEH} = \\widehat{ADC} = 90^\\circ \\end{cases} \\implies \\triangle AHE \\backsim \\triangle ACD\\text{ (g-g)}$$
$$\\implies \\dfrac{AH}{AC} = \\dfrac{AE}{AD} \\implies AH \\cdot AD = AE \\cdot AC$$

**c) Giả sử $BC = 8$ cm, tính độ dài $AH$.**

Kẻ $OM \\perp BC$ tại $M$. Ta có $OB = OC = R$ suy ra $\\triangle OBC$ cân tại $O$. Mà $OM$ là đường cao nên $OM$ là đường trung tuyến của $\\triangle OBC$.

Suy ra $M$ là trung điểm của $BC \\implies BM = MC = \\dfrac{BC}{2} = \\dfrac{8}{2} = 4$ cm.

$\\triangle OMC$ vuông tại $M$ ($OM \\perp BC$):
$$OM^2 = OC^2 - MC^2 = 5^2 - 4^2 = 25 - 16 = 9 \\implies OM = 3\\text{ cm}$$

Ta có $\\widehat{ABK} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AK$).

- $\\begin{cases} CK \\perp AC\\text{ (chứng minh trên)} \\\\ BH \\perp AC\\text{ (gt)} \\end{cases} \\implies BH \\parallel CK$.
- $\\begin{cases} BK \\perp AB \\\\ CH \\perp AB\\text{ (gt)} \\end{cases} \\implies CH \\parallel BK$.

Tứ giác $BHCK$ có $BH \\parallel CK$ và $CH \\parallel BK \\implies BHCK$ là hình bình hành. Mà $M$ là trung điểm của $BC$ (cmt) $\\implies M$ là trung điểm của $HK$.

Xét $\\triangle AHK$ có $O$ là trung điểm của $AK$ và $M$ là trung điểm của $HK \\implies OM$ là đường trung bình của $\\triangle AHK$.

$$\\implies AH = 2 \\cdot OM = 2 \\cdot 3 = 6\\text{ cm}$$

Vậy độ dài đoạn thẳng $AH$ là $6$ cm.`,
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
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = \\dfrac{x^2}{2}$ đi qua các điểm $(-4; 8), (-2; 2), (0; 0), (2; 2), (4; 8)$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì tung độ bằng $4$ nên $y = 4$.

Ta có $4 = \\dfrac{x^2}{2} \\iff \\dfrac{x^2}{2} - 4 = 0 \\iff x_1 = 2\\sqrt{2}, x_2 = -2\\sqrt{2}$.

Với $x_1 = 2\\sqrt{2}$ suy ra $y_1 = 4$. Với $x_2 = -2\\sqrt{2}$ suy ra $y_2 = 4$.

Vậy tọa độ các điểm cần tìm là $(2\\sqrt{2}; 4)$ và $(-2\\sqrt{2}; 4)$.`,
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
    solution: `**a)** Ta có $\\Delta = b^2 - 4ac = 2^2 - 4 \\cdot 3 \\cdot (-3) = 4 + 36 = 40 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Vi-ét, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{2}{3} \\\\ x_1x_2 = \\dfrac{c}{a} = \\dfrac{-3}{3} = -1 \\end{cases}$$

$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(-\\dfrac{2}{3}\\right)^2 - 2 \\cdot (-1) = \\dfrac{22}{9}$$

Ta có:
$$M = (x_1 - 2x_2)(x_2 - x_1) + x_2^2 = 3x_1x_2 - x_1^2 - x_2^2 = 3x_1x_2 - (x_1^2 + x_2^2) = 3 \\cdot (-1) - \\dfrac{22}{9} = -\\dfrac{49}{9}$$

Vậy $M = -\\dfrac{49}{9}$.`,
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
    solution: `**a)** Lợi nhuận trong ngày $= \\text{thu nhập} - \\text{chi phí}$.

Từ biểu đồ, ta có:
- Thứ 2: $150 - 100 = 50$ (triệu đồng).
- Thứ 3: $200 - 150 = 50$ (triệu đồng).
- Thứ 4: $180 - 130 = 50$ (triệu đồng).
- Thứ 5: $250 - 180 = 70$ (triệu đồng).
- Thứ 6: $220 - 170 = 50$ (triệu đồng).
- Thứ 7: $300 - 250 = 50$ (triệu đồng).
- Chủ nhật: $280 - 200 = 80$ (triệu đồng).

Vậy cửa hàng có lợi nhuận cao nhất là Chủ nhật.

**b)** Không gian mẫu gồm $7$ ngày trong tuần $\\Omega = \\{\\text{Thứ 2, Thứ 3, Thứ 4, Thứ 5, Thứ 6, Thứ 7, Chủ nhật}\\}$ nên $n(\\Omega) = 7$.

Biến cố $A$: Thu nhập lớn hơn $200$ triệu đồng xảy ra vào các ngày: Thứ 5, Thứ 6, Thứ 7, Chủ nhật.

Suy ra $n(A) = 4$ nên $P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{4}{7}$.

Biến cố $B$: Lợi nhuận lớn hơn $50$ triệu đồng xảy ra vào các ngày: Thứ 5 (lợi nhuận $70$), Chủ nhật (lợi nhuận $80$).

Suy ra $n(B) = 2$ nên $P(B) = \\dfrac{n(B)}{n(\\Omega)} = \\dfrac{2}{7}$.

Vậy $P(A) = \\dfrac{4}{7}$, $P(B) = \\dfrac{2}{7}$.`,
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
    solution: `**a)** Hồ cá là đường tròn nội tiếp hình vuông cạnh $3x$ nên bán kính hồ cá là $r = \\dfrac{3x}{2}$.

Diện tích hồ cá là:
$$S = \\pi r^2 = \\pi\\left(\\dfrac{3x}{2}\\right)^2 = \\dfrac{9\\pi}{4}x^2$$

**b)** Diện tích khu vườn là $S_{\\text{vườn}} = (3x)^2 = 9x^2\\text{ (m}^2)$.

Diện tích hồ cá là $S_{\\text{hồ}} = \\dfrac{9\\pi}{4}x^2\\text{ (m}^2)$.

Diện tích cỏ thực tế cần trồng là:
$$S_{\\text{cỏ}} = S_{\\text{vườn}} - S_{\\text{hồ}} = 9x^2 - \\dfrac{9\\pi}{4}x^2 = \\dfrac{9(4 - \\pi)}{4}x^2\\text{ (m}^2)$$

Do hao hụt $10\\%$ nên diện tích cỏ đã mua là:
$$S_{\\text{mua}} = 110\\% \\cdot S_{\\text{cỏ}} = \\dfrac{11}{10}S_{\\text{cỏ}}$$

Mà $S_{\\text{mua}} = \\dfrac{425\\,700}{50\\,000} = \\dfrac{4257}{500}\\text{ (m}^2)$ nên:
$$S_{\\text{cỏ}} = \\dfrac{10}{11} \\cdot \\dfrac{4257}{500} = \\dfrac{4257}{550} = 7,74\\text{ (m}^2)$$

Lấy $\\pi \\approx 3,14$, ta có:
$$\\dfrac{9(4 - \\pi)}{4}x^2 = \\dfrac{9(4 - 3,14)}{4}x^2 = \\dfrac{9 \\cdot 0,86}{4}x^2 = 1,935x^2$$

Do đó $1,935x^2 = 7,74 \\iff x^2 = 4 \\implies x = 2$ (vì $x > 0$).

Vậy cạnh khu vườn là $3x = 6$ (m) nên diện tích ban đầu của khu vườn là $S_{\\text{vườn}} = 6^2 = 36\\text{ (m}^2)$.

Diện tích ban đầu của khu vườn là $36\\text{ m}^2$.`,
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
    solution: `**a)** Đổi $d = 3\\text{ dm} = 30\\text{ cm}$ nên bán kính đáy là $R = \\dfrac{d}{2} = 15$ cm.

Thể tích thùng nước là:
$$V = \\pi R^2 h = \\pi \\cdot 15^2 \\cdot 36 = \\pi \\cdot 225 \\cdot 36 = 8100\\pi\\text{ cm}^3$$

Đổi ra lít: $1\\text{ l} = 1000\\text{ cm}^3$ nên $V = 8100\\pi\\text{ cm}^3 = 8,1\\pi\\text{ l} \\approx 25,45\\text{ l}$.

Vậy $V = 8100\\pi\\text{ cm}^3$.

**b)** Mỗi lần chỉ múc $90\\%$ thùng nên lượng nước mỗi lần là:
$$V_1 = 0,9 \\cdot 8100\\pi = 7290\\pi\\text{ cm}^3$$

Sau $40$ lần, lượng nước đổ vào bể là:
$$V_{40} = 40 \\cdot 7290\\pi = 291\\,600\\pi\\text{ cm}^3$$

Đổi $1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$.

Suy ra $V_{40} = 291\\,600\\pi\\text{ cm}^3 \\approx 916\\,297\\text{ cm}^3 = 0,916297\\text{ m}^3$.

Vì $0,916297 < 1$ nên sau $40$ lần lấy nước thì bể chưa đầy.

Vậy bể chưa đầy nước.`,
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
    solution: `Gọi $x$ (linh kiện/giờ) là năng suất dự kiến của mỗi máy.

Gọi $y$ (giờ) là thời gian dự kiến để hoàn thành công việc ($x \\in \\mathbb{N}^*, y > 3$).

Tổng số linh kiện mỗi máy phải sản xuất theo kế hoạch là $xy$ (linh kiện).

Vì máy thứ nhất tăng năng suất $3$ linh kiện/giờ và hoàn thành sớm $2$ giờ nên ta có phương trình:
$$(x + 3)(y - 2) = xy \\iff xy - 2x + 3y - 6 = xy \\iff -2x + 3y = 6 \\quad (1)$$

Vì máy thứ hai tăng năng suất $5$ linh kiện/giờ, hoàn thành sớm $3$ giờ và làm thêm được $15$ linh kiện nên ta có phương trình:
$$(x + 5)(y - 3) = xy + 15 \\iff xy - 3x + 5y - 15 = xy + 15 \\iff -3x + 5y = 30 \\quad (2)$$

Từ $(1)$ và $(2)$ ta có hệ phương trình:
$$\\begin{cases} -2x + 3y = 6 \\\\ -3x + 5y = 30 \\end{cases} \\implies \\begin{cases} x = 60 \\\\ y = 42 \\end{cases} \\text{ (nhận)}$$

Vậy số lượng linh kiện mà mỗi máy phải sản xuất theo kế hoạch ban đầu là: $60 \\cdot 42 = 2\\,520$ (linh kiện).`,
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
    solutionImage: "/math/c3-d2-b7-sol.png",
    solution: `**a) Chứng minh tam giác $ABD$ vuông và $OM \\perp AC$ tại $H$.**

Ta có $\\widehat{ADB} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AB$). Suy ra tam giác $ABD$ vuông tại $D$.

Ta có $\\begin{cases} MA = MC\\text{ (tính chất 2 tiếp tuyến cắt nhau)} \\\\ OA = OC = R \\end{cases} \\implies OM$ là trung trực của $AC \\implies OM \\perp AC$ tại $H$.

**b) Chứng minh $OD^2 = OH \\cdot OM$ và $\\widehat{ODH} = \\widehat{DAC}$.**

Ta có $MA$ là tiếp tuyến của $(O)$ tại $A$ nên $MA \\perp OA \\implies \\triangle OAM$ vuông tại $A$.

Xét $\\triangle OHA$ và $\\triangle OAM$: $\\begin{cases} \\widehat{AOM}\\text{ (góc chung)} \\\\ \\widehat{OHA} = \\widehat{OAM} = 90^\\circ \\end{cases} \\implies \\triangle OHA \\backsim \\triangle OAM$ (g-g) $\\implies \\dfrac{OH}{OA} = \\dfrac{OA}{OM} \\implies OA^2 = OH \\cdot OM$.

Mà $OA = OD = R$ nên $OD^2 = OH \\cdot OM$. Từ $OD^2 = OH \\cdot OM \\implies \\dfrac{OD}{OM} = \\dfrac{OH}{OD}$.

Xét $\\triangle ODH$ và $\\triangle OMD$: $\\begin{cases} \\widehat{DOM}\\text{ (góc chung)} \\\\ \\dfrac{OD}{OM} = \\dfrac{OH}{OD} \\end{cases} \\implies \\triangle ODH \\backsim \\triangle OMD$ (c-g-c) $\\implies \\widehat{ODH} = \\widehat{OMD}$.

$\\triangle ADM$ vuông tại $D$ suy ra $\\triangle ADM$ nội tiếp đường tròn đường kính $AM$. $(1)$

$\\triangle AHM$ vuông tại $H$ suy ra $\\triangle AHM$ nội tiếp đường tròn đường kính $AM$. $(2)$

Từ $(1)$ và $(2)$ suy ra bốn điểm $A, H, D, M$ cùng thuộc đường tròn đường kính $AM$. Suy ra tứ giác $AHDM$ nội tiếp $\\implies \\widehat{HMD} = \\widehat{HAD}$ (cùng chắn cung $HD$).

Vậy $\\widehat{ODH} = \\widehat{DAC}$.

**c) Tính diện tích tam giác $OEB$ theo $R$.**

Ta có $OD = OB = R$ suy ra $\\triangle OBD$ cân tại $O$. Mà $K$ là trung điểm $BD$ nên $OK \\perp BD$ tại $K \\implies \\widehat{OKM} = 90^\\circ$.

Xét $\\triangle OHE$ và $\\triangle OKM$: $\\begin{cases} \\widehat{MOK}\\text{ (góc chung)} \\\\ \\widehat{OHE} = \\widehat{OKM} = 90^\\circ \\end{cases} \\implies \\triangle OHE \\backsim \\triangle OKM$ (g-g) $\\implies \\dfrac{OH}{OK} = \\dfrac{OE}{OM} \\implies OH \\cdot OM = OK \\cdot OE$.

Theo câu b, $OH \\cdot OM = OA^2 = R^2$. Do đó $OK \\cdot OE = R^2$. Mà $OB = R$ nên $OK \\cdot OE = OB^2 \\implies \\dfrac{OK}{OB} = \\dfrac{OB}{OE}$.

Xét $\\triangle OBK$ và $\\triangle OEB$: $\\begin{cases} \\widehat{BOE}\\text{ (góc chung)} \\\\ \\dfrac{OK}{OB} = \\dfrac{OB}{OE} \\end{cases} \\implies \\triangle OBK \\backsim \\triangle OEB$ (c-g-c) $\\implies \\widehat{OBE} = \\widehat{OKB} = 90^\\circ \\implies \\triangle OEB$ vuông tại $B$.

$\\triangle OAM$ vuông tại $A$: $\\cos\\widehat{AOM} = \\dfrac{OA}{OM} = \\dfrac{R}{2R} = \\dfrac{1}{2}$. Suy ra $\\widehat{AOM} = 60^\\circ$.

Ta có $\\triangle OHA$ vuông tại $H$: $\\widehat{OAH} = 90^\\circ - \\widehat{AOM} = 90^\\circ - 60^\\circ = 30^\\circ$.

Xét $\\triangle ABE$ vuông tại $B$: $\\tan\\widehat{BAE} = \\dfrac{BE}{AB} \\implies BE = AB \\cdot \\tan 30^\\circ = 2R \\cdot \\dfrac{\\sqrt{3}}{3} = \\dfrac{2R\\sqrt{3}}{3}$.

Tam giác $OEB$ vuông tại $B$ có $OB = R$, $BE = \\dfrac{2R\\sqrt{3}}{3}$.

Diện tích tam giác $OEB$ là:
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
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = -\\dfrac{1}{2}x^2$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm thuộc $(P)$ có hoành độ gấp hai lần tung độ nên $x = 2y$. Suy ra $y = \\dfrac{1}{2}x$.

Ta có phương trình $\\dfrac{1}{2}x = -\\dfrac{1}{2}x^2 \\iff \\dfrac{1}{2}x^2 + \\dfrac{1}{2}x = 0$.

Suy ra $x = 0$ hoặc $x = -1$.

Với $x = 0 \\implies y = 0$. Với $x = -1 \\implies y = -\\dfrac{1}{2}$.

Vậy tọa độ các điểm cần tìm là $(0; 0)$ và $\\left(-1; -\\dfrac{1}{2}\\right)$.`,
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
    solution: `**a)** Ta có $2x^2 - 7x + 4 = 0$ ($a = 2; b = -7; c = 4$).

$\\Delta = b^2 - 4ac = (-7)^2 - 4 \\cdot 2 \\cdot 4 = 17 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = \\dfrac{7}{2} \\\\ x_1x_2 = \\dfrac{c}{a} = \\dfrac{4}{2} = 2 \\end{cases}$$

$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(\\dfrac{7}{2}\\right)^2 - 2 \\cdot 2 = \\dfrac{33}{4}$$

Ta có:
$$Q = \\dfrac{x_1}{x_2 + 2} + \\dfrac{x_2}{x_1 + 2} - (x_1 + x_2) = \\dfrac{x_1(x_1 + 2) + x_2(x_2 + 2)}{(x_2 + 2)(x_1 + 2)} - (x_1 + x_2)$$
$$Q = \\dfrac{x_1^2 + 2x_1 + x_2^2 + 2x_2}{x_1x_2 + 2x_1 + 2x_2 + 4} - (x_1 + x_2) = \\dfrac{(x_1^2 + x_2^2) + 2(x_1 + x_2)}{x_1x_2 + 2(x_1 + x_2) + 4} - (x_1 + x_2)$$
$$Q = \\dfrac{\\frac{33}{4} + 2 \\cdot \\frac{7}{2}}{2 + 2 \\cdot \\frac{7}{2} + 4} - \\dfrac{7}{2} = -\\dfrac{121}{52}$$`,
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
    solution: `**a)** Tổng số huy chương của trường $A$ là: $9 + 8 + 10 = 27$ (huy chương).

Tổng số huy chương của trường $B$ là: $8 + 11 + 12 = 31$ (huy chương).

Vậy tổng số huy chương của trường $B$ cao hơn.

**b)** Không gian mẫu là tổng số huy chương của trường $A$: $n(\\Omega) = 27$.

Biến cố $A$: “Huy chương lấy được là huy chương Bạc”. Số khả năng thuận lợi là số huy chương Bạc của trường $A$: $n(A) = 8$.

Xác suất của biến cố $A$ là $P(A) = \\dfrac{8}{27}$.

**c)** Không gian mẫu là tổng số huy chương của cả hai trường: $n(\\Omega) = 27 + 31 = 58$.

Biến cố $B$: “Huy chương lấy được không phải là huy chương Bạc”. Tổng số huy chương Bạc của hai trường là: $8 + 11 = 19$.

Số khả năng thuận lợi (số huy chương không phải Bạc) là: $n(B) = 58 - 19 = 39$.

Xác suất của biến cố $B$ là $P(B) = \\dfrac{39}{58}$.`,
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
    solution: `Gọi $x$ (học sinh) là số học sinh nam tham gia gói quà ($x \\in \\mathbb{N}^*, x < 14$).

Số học sinh nữ tham gia gói quà là $14 - x$ (học sinh).

Tổng số phần quà là $96$ phần, số quà nam gói được bằng số quà nữ gói được nên mỗi nhóm gói được $96 : 2 = 48$ (phần).

Số phần quà mỗi bạn nam gói được là $\\dfrac{48}{x}$ (phần).

Số phần quà mỗi bạn nữ gói được là $\\dfrac{48}{14 - x}$ (phần).

Vì số phần quà mỗi bạn nữ gói nhiều hơn mỗi bạn nam là $2$ phần nên ta có phương trình:
$$\\dfrac{48}{14 - x} - \\dfrac{48}{x} = 2$$
$$48x - 48(14 - x) = 2x(14 - x)$$
$$48x - 672 + 48x = 28x - 2x^2$$
$$2x^2 + 68x - 672 = 0$$
$$x_1 = 8; \\quad x_2 = -42$$

Vì $x > 0$ nên $x = 8$ (nhận), suy ra số học sinh nữ là $14 - 8 = 6$ (học sinh).

Vậy có $8$ học sinh nam và $6$ học sinh nữ.`,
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
    solution: `**a)** Thể tích nước trong cốc là:
$$V_{\\text{nước}} = \\pi r^2 h = \\pi \\cdot 3^2 \\cdot 12 = 108\\pi\\text{ (cm}^3) \\approx 339,12\\text{ cm}^3$$

**b)** Thể tích của $3$ viên bi thủy tinh là:
$$V_{\\text{bi}} = 3 \\cdot \\dfrac{4}{3}\\pi R^3 = 4\\pi \\cdot 2^3 = 32\\pi\\text{ (cm}^3)$$

Thể tích phần trống còn lại của cốc là:
$$V_{\\text{trống}} = \\pi r^2 (h_{\\text{cốc}} - h_{\\text{nước}}) = \\pi \\cdot 3^2 \\cdot (15 - 12) = 27\\pi\\text{ (cm}^3)$$

Vì $V_{\\text{bi}} > V_{\\text{trống}}$ ($32\\pi > 27\\pi$) nên nước trong cốc bị tràn ra ngoài.

Thể tích nước bị tràn ra ngoài là:
$$V_{\\text{tràn}} = V_{\\text{bi}} - V_{\\text{trống}} = 32\\pi - 27\\pi = 5\\pi\\text{ (cm}^3) \\approx 15,7\\text{ cm}^3$$`,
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
    solution: `**a)** Chiều dài của hồ bơi là $x - 16$ (m). Chiều rộng của hồ bơi là $x - 12$ (m).

Diện tích của hồ bơi là $(x - 16)(x - 12)\\text{ (m}^2)$.

Diện tích của cả khu đất hình vuông là $x^2\\text{ (m}^2)$.

Biểu thức $S$ biểu thị phần diện tích còn lại là:
$$S = x^2 - (x - 16)(x - 12) = x^2 - (x^2 - 12x - 16x + 192) = x^2 - x^2 + 28x - 192 = 28x - 192$$

**b)** Theo đề bài diện tích hồ bơi là $32\\text{ m}^2$ nên ta có phương trình:
$$(x - 16)(x - 12) = 32 \\iff x^2 - 28x + 192 = 32 \\iff x^2 - 28x + 160 = 0$$
$$x_1 = 20; \\quad x_2 = 8$$

Vì điều kiện $x > 16$ nên $x = 20$ (nhận), $x = 8$ (loại).

Vậy độ dài cạnh hình vuông của khu đất là $20$ m.`,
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
    solutionImage: "/math/c3-d3-b7-sol.png",
    solution: `**a) Chứng minh $\\triangle ABD \\backsim \\triangle CBK$ và $CB$ là phân giác $\\widehat{KCM}$.**

Xét $\\triangle ABD$ và $\\triangle CBK$ có:
$$\\begin{cases} \\widehat{ADB} = \\widehat{CKB} = 90^\\circ \\\\ \\widehat{ABD} = \\widehat{CBK}\\text{ (góc chung)} \\end{cases} \\implies \\triangle ABD \\backsim \\triangle CBK\\text{ (g-g)}$$
$$\\implies \\widehat{BAD} = \\widehat{BCK}\\text{ (hai góc tương ứng)}$$

Ta có $\\widehat{BAD} = \\widehat{BCM}$ (hai góc nội tiếp cùng chắn cung $BM$).

Suy ra $\\widehat{BCK} = \\widehat{BCM}$. Vậy $CB$ là tia phân giác của $\\widehat{KCM}$.

**b) Chứng minh $EG \\perp AQ$.**

Ta có $\\triangle BEC$ vuông tại $E$, $EI$ là trung tuyến $\\implies IE = IC = \\dfrac{1}{2}BC \\implies \\triangle IEC$ cân tại $I$.

$\\implies \\widehat{IEC} = \\widehat{ACB}$ (tính chất tam giác cân). Mà $\\widehat{AEG} = \\widehat{IEC}$ (hai góc đối đỉnh) $\\implies \\widehat{AEG} = \\widehat{ACB}$.

Ta lại có $\\widehat{ACB} = \\widehat{AQE} = \\dfrac{1}{2}\\text{sđ}\\wideparen{AB}$. Vậy $\\widehat{AQE} = \\widehat{AEG}$.

Xét $\\triangle AEG$ và $\\triangle AQE$ có:
$$\\begin{cases} \\widehat{EAQ}\\text{ (góc chung)} \\\\ \\widehat{AEG} = \\widehat{AQE}\\text{ (cmt)} \\end{cases} \\implies \\triangle AEG \\backsim \\triangle AQE\\text{ (g-g)} \\implies \\widehat{AGE} = \\widehat{AEQ} = 90^\\circ$$

Vậy $EG \\perp AQ$.

**c) Tính bán kính đường tròn ngoại tiếp $\\triangle BOC$.**

Ta có $\\widehat{BAC} = 60^\\circ \\implies \\widehat{BOC} = 2\\widehat{BAC} = 120^\\circ$.

Vì $OB = OC = R$ nên $\\triangle OBC$ cân tại $O$. $OI$ là trung tuyến nên $OI$ là đường trung trực, phân giác $\\implies \\widehat{BOI} = \\dfrac{1}{2}\\widehat{BOC} = 60^\\circ$.

Gọi $O'$ là tâm đường tròn ngoại tiếp $\\triangle BOC \\implies O'B = O'C$. Do đó $O'$ thuộc đường trung trực của $BC$, tức là $O' \\in OI$.

Ta có $\\widehat{BOO'} = \\widehat{BOI} = 60^\\circ$.

Xét $\\triangle O'BO$ có $O'B = O'O$ (cùng là bán kính đường tròn ngoại tiếp $\\triangle BOC$) $\\implies \\triangle O'BO$ cân tại $O'$.

Mà $\\widehat{BOO'} = 60^\\circ$ nên $\\triangle O'BO$ là tam giác đều $\\implies O'B = OB = R$.

Vậy bán kính đường tròn ngoại tiếp tam giác $BOC$ là $R$.`,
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
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = \\dfrac{1}{2}x^2$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm $M$ có tung độ gấp đôi hoành độ nên $y = 2x$.

Ta có phương trình $\\dfrac{1}{2}x^2 = 2x \\iff \\dfrac{1}{2}x^2 - 2x = 0 \\iff x_1 = 0; \\quad x_2 = 4$.

Vì điểm $M$ khác gốc tọa độ $O(0; 0)$ nên chọn $x = 4$. Với $x = 4$ suy ra $y = 8$.

Vậy tọa độ điểm cần tìm là $(4; 8)$.`,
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
    hint: `$A = (x_1 + x_2)(x_1^2 - x_1x_2 + x_2^2) - 3x_1x_2(x_1 + x_2)$.`,
    solution: `**a)** Ta có $3x^2 - 2x - 2 = 0$ ($a = 3; b = -2; c = -2$).

$\\Delta = b^2 - 4ac = (-2)^2 - 4 \\cdot 3 \\cdot (-2) = 4 + 24 = 28 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = \\dfrac{2}{3} \\\\ x_1x_2 = \\dfrac{c}{a} = -\\dfrac{2}{3} \\end{cases}$$

$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(\\dfrac{2}{3}\\right)^2 - 2 \\cdot \\left(-\\dfrac{2}{3}\\right) = \\dfrac{16}{9}$$

Ta có:
$$A = x_1^3 + x_2^3 - 3x_1^2x_2 - 3x_1x_2^2$$
$$A = (x_1 + x_2)(x_1^2 - x_1x_2 + x_2^2) - 3x_1x_2(x_1 + x_2)$$
$$A = \\dfrac{2}{3} \\cdot \\left[\\dfrac{16}{9} - \\left(-\\dfrac{2}{3}\\right)\\right] - 3 \\cdot \\left(-\\dfrac{2}{3}\\right) \\cdot \\dfrac{2}{3} = \\dfrac{80}{27}$$`,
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
    solution: `**a) Tìm không gian mẫu:** Chọn ngẫu nhiên đồng thời $4$ tấm bìa từ $6$ tấm bìa, số cách chọn là:
$$n(\\Omega) = \\dfrac{6 \\cdot 5 \\cdot 4 \\cdot 3}{4 \\cdot 3 \\cdot 2 \\cdot 1} = 15\\text{ (cách chọn)}$$

Vì các chữ số được sắp xếp theo thứ tự $a < b < c < d$ nên mỗi cách chọn $4$ tấm bìa tương ứng với duy nhất một số có $4$ chữ số. Các kết quả có thể xảy ra là:
$$\\Omega = \\{1234; 1235; 1236; 1245; 1246; 1256; 1345; 1346; 1356; 1456; 2345; 2346; 2356; 2456; 3456\\}$$

**b) Tìm khả năng thuận lợi của biến cố $A$:** “Số thu được có chữ số cuối lớn hơn chữ số đầu $3$ đơn vị”: Vì $a < b < c < d$ và $d = a + 3$, ta liệt kê các trường hợp:
- Trường hợp 1: $a = 1 \\implies d = 4$. Các số $b, c$ thuộc $\\{2, 3\\}$. Có $1$ bộ: $(1, 2, 3, 4)$.
- Trường hợp 2: $a = 2 \\implies d = 5$. Các số $b, c$ thuộc $\\{3, 4\\}$. Có $1$ bộ: $(2, 3, 4, 5)$.
- Trường hợp 3: $a = 3 \\implies d = 6$. Các số $b, c$ thuộc $\\{4, 5\\}$. Có $1$ bộ: $(3, 4, 5, 6)$.

Suy ra $n(A) = 3$.

**c)** Xác suất của biến cố $A$ là: $P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{3}{15} = \\dfrac{1}{5}$.`,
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
    solution: `**a) Biểu thức tính diện tích phần đất lát gạch:**

Do lối đi xung quanh rộng $1$ m nên đường chéo của hình vuông trồng cây là: $d = x - 1 - 1 = x - 2$ (m).

Diện tích khu đất trồng cây (hình vuông) tính theo hai đường chéo là:
$$S_{\\text{hc}} = \\dfrac{d \\cdot d}{2} = \\dfrac{(x - 2)(x - 2)}{2} = \\dfrac{(x - 2)^2}{2}\\text{ (m}^2)$$

Diện tích hồ cá (hình chữ nhật) bằng $4$ lần diện tích khu đất trồng cây nên:
$$S_{\\text{cá}} = 4 \\cdot \\dfrac{(x - 2)^2}{2} = 2(x - 2)^2\\text{ (m}^2)$$

Diện tích tổng thể mảnh đất là: $S_{\\text{tổng}} = x \\cdot y\\text{ (m}^2)$.

Diện tích phần đất lát gạch bằng diện tích tổng thể trừ đi diện tích hồ cá và diện tích trồng cây:
$$S = S_{\\text{tổng}} - S_{\\text{cá}} - S_{\\text{hc}} = xy - 2(x - 2)^2 - \\dfrac{(x - 2)^2}{2} = xy - \\dfrac{4(x - 2)^2 + (x - 2)^2}{2}$$

Vậy biểu thức cần tìm là $S = xy - \\dfrac{5(x - 2)^2}{2}$.

**b) Tính chiều dài $y$ của khu đất:**

Chiều rộng của hồ cá là: $x - 1 - 1 = x - 2$ (m). Chiều dài của hồ cá là: $y - 3 - (x - 2)$ (m).

Diện tích hồ cá được tính theo công thức dài nhân rộng là:
$$S_{\\text{cá}} = (x - 2)[y - 3 - (x - 2)] = (x - 2)(y - x - 1)\\text{ (m}^2)$$

Theo câu a, ta có $S_{\\text{cá}} = 2(x - 2)^2$:
$$(x - 2)(y - x - 1) = 2(x - 2)^2 \\iff (x - 2)(y - x - 1 - 2x + 4) = 0 \\iff (x - 2)(y - 3x + 3) = 0$$

Suy ra $x = 2$ hoặc $y = 3x - 3$. Mà $x > 2$ (do có lối đi $1$ m mỗi bên) nên $y = 3x - 3$.

Theo đề bài, diện tích phần lát gạch là $50\\text{ m}^2$, ta có phương trình:
$$xy - \\dfrac{5(x - 2)^2}{2} = 50$$

Thay $y = 3x - 3$ vào phương trình trên:
$$x(3x - 3) - \\dfrac{5(x - 2)^2}{2} = 50 \\iff 6x^2 - 6x - (5x^2 - 20x + 20) = 100 \\iff x^2 + 14x - 120 = 0$$

Suy ra $x_1 = 6$ (nhận), $x_2 = -20$ (loại).

Với $x = 6$, ta được $y = 3 \\cdot 6 - 3 = 15$.

Vậy chiều dài của khu đất là $y = 15$ m.`,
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
    solution: `**a)** Gọi $R$ (cm) là bán kính của mặt cầu tạo nên hồ cá ($R > 0$).

Vì $AB$ là đường kính miệng hồ nên $I$ là trung điểm của $AB$, suy ra $IA = \\dfrac{AB}{2} = \\dfrac{60}{2} = 30$ (cm).

Vì $T$ là điểm sâu nhất của hồ cá nên $O, I, T$ thẳng hàng và $OT = R$ là bán kính.

Vì $IT = 90$ cm và $IT > R$ nên điểm $O$ nằm giữa $I$ và $T$, ta có $OI = IT - OT = 90 - R$.

$\\triangle OIA$ vuông tại $I$ (do $OI \\perp AB$ tại $I$):
$$OA^2 = OI^2 + IA^2\\text{ (định lý Pythagore)}$$
$$R^2 = (90 - R)^2 + 30^2 \\iff R^2 = 8100 - 180R + R^2 + 900 \\iff 180R = 9000 \\iff R = 50\\text{ (cm)}$$

Vậy bán kính $R$ của mặt cầu là $R = 50$ cm.

**b)** Khoảng cách từ mặt nước đến điểm sâu nhất $T$ của hồ là: $h = IT - 40 = 90 - 40 = 50$ (cm).

Vì $h = R = 50$ (cm) nên mặt nước đi qua tâm $O$ của mặt cầu. Khi đó, phần nước trong hồ tạo thành một nửa hình cầu bán kính $R = 50$ cm.

Thể tích nước rót vào hồ là:
$$V_{\\text{nc}} = \\dfrac{1}{2} \\cdot \\dfrac{4}{3}\\pi R^3 = \\dfrac{2}{3}\\pi \\cdot 50^3 = \\dfrac{250\\,000\\pi}{3}\\text{ (cm}^3)$$

Đổi sang đơn vị lít ($1\\text{ lít} = 1\\,000\\text{ cm}^3$):
$$V_{\\text{nc}} = \\dfrac{250\\,000\\pi}{3 \\cdot 1\\,000} = \\dfrac{250\\pi}{3} \\approx 261,799\\ldots\\text{ (lít)}$$

Làm tròn đến chữ số thập phân thứ nhất theo yêu cầu đề bài, ta được $261,8$ (lít).

Vậy thể tích nước rót vào hồ là $261,8$ lít.`,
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
    solution: `Gọi $x$ (lít) là số lít nhiên liệu loại I và $y$ (lít) là số lít nhiên liệu loại II nhà máy sản xuất được ($x, y > 0$).

Vì nhiên liệu loại I có tỉ lệ chất $A$ và chất $B$ là $1 : 9$ nên lượng chất $A$ là $\\dfrac{1}{10}x$ (lít) và lượng chất $B$ là $\\dfrac{9}{10}x$ (lít).

Vì nhiên liệu loại II có tỉ lệ chất $A$ và chất $B$ là $1 : 3$ nên lượng chất $A$ là $\\dfrac{1}{4}y$ (lít) và lượng chất $B$ là $\\dfrac{3}{4}y$ (lít).

Do sử dụng hết $135$ lít chất $A$ nên ta có phương trình:
$$\\dfrac{1}{10}x + \\dfrac{1}{4}y = 135 \\quad (1)$$

Do sử dụng hết $615$ lít chất $B$ nên ta có phương trình:
$$\\dfrac{9}{10}x + \\dfrac{3}{4}y = 615 \\quad (2)$$

Từ $(1)$ và $(2)$ ta có hệ phương trình:
$$\\begin{cases} \\dfrac{1}{10}x + \\dfrac{1}{4}y = 135 \\\\ \\dfrac{9}{10}x + \\dfrac{3}{4}y = 615 \\end{cases} \\implies \\begin{cases} x = 350 \\\\ y = 400 \\end{cases}$$

Vậy nhà máy sản xuất được $350$ lít nhiên liệu loại I và $400$ lít nhiên liệu loại II.`,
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
    solutionImage: "/math/c4-d1-b7-sol.png",
    solution: `**a) Chứng minh: $\\widehat{KBO} = 90^\\circ$ và $KAOB$ là tứ giác nội tiếp.**

Ta có $OA = OB = R \\implies \\triangle OAB$ cân tại $O$. $OH$ là đường trung tuyến nên $OH$ là phân giác, đường cao của $\\triangle OAB$. Suy ra $\\widehat{AOK} = \\widehat{BOK}$.

Xét $\\triangle KAO$ và $\\triangle KBO$ có:
$$\\begin{cases} OA = OB = R \\\\ OK\\text{ là cạnh chung} \\\\ \\widehat{AOK} = \\widehat{BOK}\\text{ (cmt)} \\end{cases} \\implies \\triangle KAO = \\triangle KBO\\text{ (c-g-c)} \\implies \\widehat{KBO} = \\widehat{KAO} = 90^\\circ$$

Vậy $\\widehat{KBO} = 90^\\circ$.

$\\triangle KAO$ vuông tại $A$ (do $KA$ là tiếp tuyến) suy ra $\\triangle KAO$ nội tiếp đường tròn đường kính $OK$. $(1)$

$\\triangle KBO$ vuông tại $B$ (do $\\widehat{KBO} = 90^\\circ$) suy ra $\\triangle KBO$ nội tiếp đường tròn đường kính $OK$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $K, A, O, B$ cùng thuộc một đường tròn đường kính $OK$. Suy ra tứ giác $KAOB$ nội tiếp.

**b) Chứng minh: $OH \\cdot OK = OC^2$, từ đó suy ra $\\widehat{OCH} = \\widehat{OKC}$.**

Xét $\\triangle OHA$ và $\\triangle OAK$: $\\begin{cases} \\widehat{KOA}\\text{ (góc chung)} \\\\ \\widehat{OHA} = \\widehat{OAK} = 90^\\circ \\end{cases} \\implies \\triangle OHA \\backsim \\triangle OAK$ (g-g) $\\implies \\dfrac{OH}{OA} = \\dfrac{OA}{OK} \\implies OA^2 = OH \\cdot OK$.

Mà $OA = OC = R \\implies OC^2 = OH \\cdot OK \\implies \\dfrac{OH}{OC} = \\dfrac{OC}{OK}$.

Xét $\\triangle OHC$ và $\\triangle OCK$: $\\begin{cases} \\widehat{COK}\\text{ (góc chung)} \\\\ \\dfrac{OH}{OC} = \\dfrac{OC}{OK} \\end{cases} \\implies \\triangle OHC \\backsim \\triangle OCK$ (c-g-c) $\\implies \\widehat{OCH} = \\widehat{OKC}$ (hai góc tương ứng).

**c) Tính bán kính đường tròn ngoại tiếp tứ giác $KHIE$ biết $\\widehat{KAB} = 70^\\circ$ và $HI = 6$ cm.**

Chứng minh $KC \\perp OE$ tại $I$ và $KHIE$ nội tiếp:

$\\triangle OHE$ vuông tại $H$ suy ra $\\triangle OHE$ nội tiếp đường tròn đường kính $OE$. $(3)$

$\\triangle OCE$ vuông tại $C$ suy ra $\\triangle OCE$ nội tiếp đường tròn đường kính $OE$. $(4)$

Từ $(3)$ và $(4)$ suy ra $O, H, C, E$ cùng thuộc đường tròn đường kính $OE \\implies \\widehat{OEH} = \\widehat{OCH}$ (hai góc nội tiếp cùng chắn cung $OH$).

Theo câu b, ta có $\\widehat{OCH} = \\widehat{OKC}$. Suy ra $\\widehat{OEH} = \\widehat{OKC}$.

Xét $\\triangle OIK$ và $\\triangle OHE$: $\\begin{cases} \\widehat{KOI}\\text{ là góc chung} \\\\ \\widehat{OKI} = \\widehat{OEH} \\end{cases} \\implies \\triangle OIK \\backsim \\triangle OHE$ (g-g) $\\implies \\widehat{OIK} = \\widehat{OHE} = 90^\\circ \\implies KC \\perp OE$ tại $I$.

Xét tứ giác $KHIE$: $\\triangle KIE$ vuông tại $I$ và $\\triangle KHE$ vuông tại $H$ nên $K, H, I, E$ cùng thuộc một đường tròn đường kính $KE$, bán kính $r = \\dfrac{KE}{2}$.

Tính $HC$ và $AH$: Ta có $\\widehat{KAB} = \\widehat{AOH} = 70^\\circ$ (cùng phụ $\\widehat{HAO}$).

$\\triangle AHO$ vuông tại $H$: $AH = OA \\cdot \\sin\\widehat{AOH} = R\\sin 70^\\circ$; $OH = OA \\cdot \\cos\\widehat{AOH} = R\\cos 70^\\circ$.

Kẻ $CD \\perp OH$ tại $D$. $\\widehat{COD} = \\widehat{AOH} = 70^\\circ$ (hai góc đối đỉnh).

$\\triangle OCD$ vuông tại $D$ có $OD = OC\\cos 70^\\circ = R\\cos 70^\\circ$ và $CD = OC\\sin 70^\\circ = R\\sin 70^\\circ$.

Ta có $HD = HO + OD = 2R\\cos 70^\\circ$.

$\\triangle HCD$ vuông tại $D$: $HC^2 = CD^2 + HD^2 = R^2(\\sin^2 70^\\circ + 4\\cos^2 70^\\circ) \\implies HC = R\\sqrt{\\sin^2 70^\\circ + 4\\cos^2 70^\\circ}$.

Chứng minh $\\triangle AHC \\backsim \\triangle AOE$ và tính $OE$:

Xét $\\triangle AHC$ và $\\triangle AOE$ có $\\widehat{OAE}$ chung và $\\widehat{ACH} = \\widehat{AEO}$ (cùng phụ với $\\widehat{EOC}$) $\\implies \\triangle AHC \\backsim \\triangle AOE$ (g-g) $\\implies \\dfrac{HC}{OE} = \\dfrac{AH}{AO} \\implies OE = \\dfrac{HC \\cdot AO}{AH} = \\dfrac{R\\sqrt{\\sin^2 70^\\circ + 4\\cos^2 70^\\circ}}{\\sin 70^\\circ}$.

Tính bán kính $r$:

Xét $\\triangle OIH$ và $\\triangle OKE$ có $\\widehat{KOE}$ chung và $\\widehat{OIH} = \\widehat{OKE}$ (cùng bù $\\widehat{EIH}$) $\\implies \\triangle OIH \\backsim \\triangle OKE$ (g-g) $\\implies \\dfrac{HI}{KE} = \\dfrac{OH}{OE} \\implies KE = \\dfrac{HI \\cdot OE}{OH}$.

Bán kính $r = \\dfrac{KE}{2} = \\dfrac{HI}{2} \\cdot \\dfrac{OE}{OH} = 3 \\cdot \\dfrac{OE}{OH} \\approx \\dfrac{3 \\cdot 1,1623}{0,9397 \\cdot 0,3420} \\approx 10,85\\text{ cm}$.`,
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
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = \\dfrac{x^2}{2}$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm thuộc $(P)$ có tung độ gấp đôi hoành độ nên $y = 2x$.

Ta có phương trình $2x = \\dfrac{x^2}{2} \\iff \\dfrac{x^2}{2} - 2x = 0 \\iff x_1 = 0; \\quad x_2 = 4$.

Với $x_1 = 0 \\implies y_1 = 0$. Với $x_2 = 4 \\implies y_2 = 8$.

Vậy tọa độ các điểm cần tìm là $(0; 0)$ và $(4; 8)$.`,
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
    solution: `**a)** Ta có $2025x^2 + 2025x - 2 = 0$ ($a = 2025; b = 2025; c = -2$).

Ta có $\\Delta = b^2 - 4ac = 2025^2 - 4 \\cdot 2025 \\cdot (-2) = 2025^2 + 16200 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{2025}{2025} = -1 \\\\ x_1x_2 = \\dfrac{c}{a} = -\\dfrac{2}{2025} \\end{cases}$$

Biến đổi biểu thức trong căn:
$$\\dfrac{1}{4}(x_1 - x_2)^2 + \\dfrac{2027}{8}x_1x_2 = \\dfrac{1}{4}[(x_1 + x_2)^2 - 4x_1x_2] + \\dfrac{2027}{8}x_1x_2$$
$$= \\dfrac{1}{4}(x_1 + x_2)^2 - x_1x_2 + \\dfrac{2027}{8}x_1x_2 = \\dfrac{1}{4}(x_1 + x_2)^2 + \\dfrac{2019}{8}x_1x_2$$

Thay giá trị vào biểu thức:
$$T = \\dfrac{(-1)^{2026}}{\\sqrt{\\dfrac{1}{4}(-1)^2 + \\dfrac{2019}{8} \\cdot \\left(-\\dfrac{2}{2025}\\right)}} = \\dfrac{1}{\\sqrt{\\dfrac{1}{4} - \\dfrac{2019}{4 \\cdot 2025}}} = \\dfrac{1}{\\sqrt{\\dfrac{1}{1350}}} = \\sqrt{1350} = 15\\sqrt{6}$$`,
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
    solution: `**a)** Tổng số huy chương Vàng của $10$ quốc gia là:
$$233 + 91 + 87 + 57 + 52 + 50 + 3 + 2 + 1 + 0 = 576\\text{ (huy chương)}$$

Tỉ lệ phần trăm số huy chương Vàng của Việt Nam là:
$$\\dfrac{87}{576} \\cdot 100\\% \\approx 15,1\\%$$

**b)** Tổng số huy chương của mỗi quốc gia là:
- Thái Lan: $233 + 154 + 112 = 499$
- Indonesia: $91 + 111 + 131 = 333$
- Việt Nam: $87 + 81 + 110 = 278$
- Malaysia: $57 + 57 + 117 = 231$
- Singapore: $52 + 61 + 89 = 202$
- Philippines: $50 + 73 + 154 = 277$
- Myanmar: $3 + 21 + 49 = 73$
- Lào: $2 + 9 + 28 = 39$
- Brunei: $1 + 3 + 5 = 9$
- Timor-Leste: $0 + 1 + 7 = 8$

**c)** Không gian mẫu là chọn $1$ quốc gia từ $10$ quốc gia nên $n(\\Omega) = 10$.

Tổng số huy chương của cả $10$ quốc gia là:
$$499 + 333 + 278 + 231 + 202 + 277 + 73 + 39 + 9 + 8 = 1\\,949\\text{ (huy chương)}$$

Giá trị trung bình tổng số huy chương của $10$ quốc gia là: $\\dfrac{1949}{10} = 194,9$ (huy chương).

Gọi $A$ là biến cố “quốc gia được chọn có tổng số huy chương lớn hơn $194,9$”.

Các quốc gia có tổng số huy chương lớn hơn $194,9$ là: Thái Lan ($499$), Indonesia ($333$), Việt Nam ($278$), Malaysia ($231$), Singapore ($202$), Philippines ($277$).

Số kết quả thuận lợi cho biến cố $A$ là $n(A) = 6$.

Xác suất của biến cố $A$ là: $P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{6}{10} = \\dfrac{3}{5}$.`,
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
    solution: `**a)** Gọi hình chữ nhật là $ABCD$, các trung điểm của các cạnh $AB, BC, CD, DA$ lần lượt là $M, N, P, Q$.

Vì $M$ là trung điểm $AB$ nên $MB = \\dfrac{8a}{2} = 4a$ (m).

Vì $N$ là trung điểm $BC$ nên $BN = \\dfrac{6a}{2} = 3a$ (m).

Xét $\\triangle MBN$ vuông tại $B$:
$$MN^2 = MB^2 + BN^2\\text{ (định lý Pythagore)} = (4a)^2 + (3a)^2 = 16a^2 + 9a^2 = 25a^2$$
$$\\implies MN = 5a\\text{ (m) (vì } a > 0\\text{)}$$

Chu vi hình thoi $MNPQ$ là $4 \\cdot MN = 4 \\cdot 5a = 20a$ (m).

Theo đề bài, chu vi ao cá là $100$ mét nên: $20a = 100 \\iff a = 5$.

Vậy $a = 5$.

**b)** Diện tích khu vườn hình chữ nhật là: $8a \\cdot 6a = 48a^2\\text{ (m}^2)$.

Diện tích ao cá hình thoi là: $\\dfrac{1}{2} \\cdot 8a \\cdot 6a = 24a^2\\text{ (m}^2)$.

Diện tích phần đất trồng cỏ nhung là: $48a^2 - 24a^2 = 24a^2\\text{ (m}^2)$.

Với $a = 5$, diện tích trồng cỏ là: $24 \\cdot 5^2 = 600\\text{ (m}^2)$.

Số tiền bác Hai cần trả để trồng cỏ nhung là: $600 \\cdot 65 = 39\\,000$ (nghìn đồng) $= 39$ (triệu đồng).

Vậy số tiền cần trả là $39$ triệu đồng.`,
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
    solution: `**a)** Bán kính của quả cầu là $R = \\dfrac{d}{2} = \\dfrac{2,9}{2} = 1,45$ (dm).

Thể tích quả cầu là:
$$V_{\\text{cầu}} = \\dfrac{4}{3}\\pi R^3 = \\dfrac{4}{3}\\pi(1,45)^3 \\approx 12,77\\text{ (dm}^3)$$

**b)** Vì quả cầu đặt vừa khít lon nên bán kính đáy lon bằng bán kính quả cầu $r = R = 1,45$ dm.

Nước vừa ngập quả cầu nên chiều cao mực nước lúc sau bằng đường kính quả cầu $h_{\\text{sau}} = d = 2,9$ dm.

Thể tích nước trong lon là:
$$V_{\\text{nước}} = V_{\\text{trụ}} - V_{\\text{cầu}} = \\pi R^2 \\cdot (2R) - \\dfrac{4}{3}\\pi R^3 = 2\\pi R^3 - \\dfrac{4}{3}\\pi R^3 = \\dfrac{2}{3}\\pi R^3$$

Gọi $h_0$ là chiều cao mực nước ban đầu. Ta có:
$$V_{\\text{nước}} = \\pi R^2 h_0 \\implies \\pi R^2 h_0 = \\dfrac{2}{3}\\pi R^3 \\implies h_0 = \\dfrac{2}{3}R \\implies h_0 = \\dfrac{2}{3} \\cdot 1,45 \\approx 0,97\\text{ (dm)}$$`,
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
    solution: `Gọi $v_t$ (km/h) là vận tốc riêng của thuyền ngày thường và $v_n$ (km/h) là vận tốc của dòng nước ($v_t > v_n > 0$).

Gọi $S = AB > 0$ (km) là độ dài quãng đường sông.

Ngày thường, vận tốc xuôi dòng là $v_t + v_n$ và vận tốc ngược dòng là $v_t - v_n$, nên tổng thời gian đi và về là:
$$t_1 = \\dfrac{S}{v_t + v_n} + \\dfrac{S}{v_t - v_n} = \\dfrac{2 S v_t}{v_t^2 - v_n^2}$$

Hôm tăng tốc, vận tốc riêng của thuyền là $2v_t$, nên tổng thời gian đi và về là:
$$t_2 = \\dfrac{S}{2v_t + v_n} + \\dfrac{S}{2v_t - v_n} = \\dfrac{4 S v_t}{4v_t^2 - v_n^2}$$

Theo đề bài, thời gian chỉ còn bằng $40\\% = \\dfrac{2}{5}$ so với ngày thường nên $t_2 = \\dfrac{2}{5}t_1$:
$$\\dfrac{4 S v_t}{4v_t^2 - v_n^2} = \\dfrac{2}{5} \\cdot \\dfrac{2 S v_t}{v_t^2 - v_n^2}$$

Chia hai vế cho $4 S v_t > 0$:
$$\\dfrac{1}{4v_t^2 - v_n^2} = \\dfrac{1}{5(v_t^2 - v_n^2)} \\iff 5v_t^2 - 5v_n^2 = 4v_t^2 - v_n^2 \\iff v_t^2 = 4v_n^2 \\implies \\dfrac{v_t}{v_n} = 2$$

Vậy tỉ số vận tốc riêng của thuyền ngày thường so với vận tốc dòng nước là $2$.`,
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
    solutionImage: "/math/c4-d2-b7-sol.png",
    solution: `**a) Chứng minh $OA \\perp BC$ tại $H$ và $BC^2 = 2 \\cdot SC \\cdot HA$.**

Ta có $\\begin{cases} AB = AC\\text{ (tính chất hai tiếp tuyến cắt nhau)} \\\\ OB = OC = R\\text{ (bán kính)} \\end{cases}$

Suy ra $OA$ là đường trung trực của đoạn thẳng $BC \\implies OA \\perp BC$ tại $H \\implies H$ là trung điểm của $BC$.

Xét $\\triangle SBC$ có $O$ là trung điểm của $SB$ và $H$ là trung điểm của $BC \\implies OH$ là đường trung bình của $\\triangle SBC \\implies SC = 2 \\cdot OH$.

Ta có $\\widehat{ABH} = \\widehat{BOH}$ (cùng phụ $\\widehat{OBH}$).

Xét $\\triangle ABH$ và $\\triangle BOH$: $\\begin{cases} \\widehat{AHB} = \\widehat{BHO} = 90^\\circ \\\\ \\widehat{ABH} = \\widehat{BOH}\\text{ (cmt)} \\end{cases} \\implies \\triangle ABH \\backsim \\triangle BOH$ (g-g) $\\implies \\dfrac{AH}{BH} = \\dfrac{BH}{OH} \\implies BH^2 = AH \\cdot OH$.

Ta có $BC = 2 \\cdot BH \\implies BC^2 = 4 \\cdot BH^2 = 4 \\cdot AH \\cdot OH = 2 \\cdot HA \\cdot (2 \\cdot OH)$.

Mà $SC = 2 \\cdot OH$ (cmt). Vậy $BC^2 = 2 \\cdot SC \\cdot HA$.

**b) Tính độ dài đoạn thẳng $CS$ theo $R$ và $r$.**

Ta có $OC = OI = R \\implies \\triangle OCI$ cân tại $O \\implies \\widehat{OCI} = \\widehat{OIC}$ (tính chất tam giác cân). $(1)$

Ta có $\\widehat{ACI} + \\widehat{OCI} = \\widehat{ACO} = 90^\\circ$ ($AC$ là tiếp tuyến) $\\implies \\widehat{ACI} = 90^\\circ - \\widehat{OCI}$. $(2)$

Xét $\\triangle HIC$ vuông tại $H$: $\\widehat{HCI} + \\widehat{HIC} = 90^\\circ \\implies \\widehat{HCI} = 90^\\circ - \\widehat{HIC}$. $(3)$

Từ $(1), (2)$ và $(3)$ suy ra $\\widehat{ACI} = \\widehat{HCI} \\implies CI$ là tia phân giác của $\\widehat{ACB}$.

Xét $\\triangle ABC$ có $AI$ là phân giác $\\widehat{BAC}$ và $CI$ là phân giác $\\widehat{ACB} \\implies I$ là tâm đường tròn nội tiếp $\\triangle ABC$.

Vì $I$ là tâm đường tròn nội tiếp và $IH \\perp BC$ tại $H$ (do $OA \\perp BC$) suy ra $IH = r$ (bán kính đường tròn nội tiếp).

Ta có $OH = OI - IH = R - r \\implies SC = 2 \\cdot OH = 2(R - r)$. Vậy $CS = 2(R - r)$.

**c) Chứng minh: bốn điểm $C, H, E, A$ cùng thuộc một đường tròn.**

Kẻ $CK \\perp AB$ tại $K$. Ta có $HD \\perp AB$ (gt) nên $HD \\parallel CK$.

Xét $\\triangle BCK$ có $H$ là trung điểm của $BC$ và $HD \\parallel CK \\implies D$ là trung điểm của $BK$.

Ta có $\\widehat{AOB} = \\widehat{CBK}$ (cùng phụ với $\\widehat{OBH}$).

Xét $\\triangle ABO$ và $\\triangle CKB$: $\\begin{cases} \\widehat{ABO} = \\widehat{CKB} = 90^\\circ \\\\ \\widehat{AOB} = \\widehat{CBK}\\text{ (cmt)} \\end{cases} \\implies \\triangle ABO \\backsim \\triangle CKB$ (g-g) $\\implies \\dfrac{AB}{CK} = \\dfrac{BO}{KB}$.

Ta có $F$ là trung điểm của $OB \\implies BO = 2BF$. $D$ là trung điểm của $BK \\implies KB = 2KD$.

Thay vào tỉ số trên: $\\dfrac{AB}{CK} = \\dfrac{2BF}{2KD} = \\dfrac{BF}{KD} \\implies \\dfrac{AB}{BF} = \\dfrac{CK}{KD}$.

Xét $\\triangle ABF$ và $\\triangle CKD$: $\\begin{cases} \\widehat{ABF} = \\widehat{CKD} = 90^\\circ \\\\ \\dfrac{AB}{BF} = \\dfrac{CK}{KD}\\text{ (cmt)} \\end{cases} \\implies \\triangle ABF \\backsim \\triangle CKD$ (c-g-c) $\\implies \\widehat{BFA} = \\widehat{CDK}$.

Trong $\\triangle ABF$ vuông tại $B$: $\\widehat{BFA} + \\widehat{BAF} = 90^\\circ \\implies \\widehat{CDK} + \\widehat{BAF} = 90^\\circ \\implies \\widehat{AED} = 90^\\circ \\implies AF \\perp CD$ tại $E$.

$\\triangle AEC$ vuông tại $E \\implies \\triangle AEC$ nội tiếp đường tròn đường kính $AC$. $(1)$

$\\triangle AHC$ vuông tại $H \\implies \\triangle AHC$ nội tiếp đường tròn đường kính $AC$. $(2)$

Từ $(1)$ và $(2)$ suy ra bốn điểm $A, H, E, C$ cùng thuộc đường tròn đường kính $AC$.`,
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
    solution: `**a)** Lập bảng giá trị và vẽ đồ thị $(P): y = -\\dfrac{x^2}{4}$ (xem bảng giá trị và đồ thị gốc ở hình trên).

**b)** Vì điểm $M$ có tung độ bằng $2$ lần hoành độ nên ta có $y = 2x$.

Ta có phương trình $2x = -\\dfrac{x^2}{4} \\iff \\dfrac{x^2}{4} + 2x = 0 \\iff x_1 = 0; \\quad x_2 = -8$.

Với $x_1 = 0 \\implies y_1 = 0$. Với $x_2 = -8 \\implies y_2 = -16$.

Vậy tọa độ các điểm cần tìm là $(0; 0)$ và $(-8; -16)$.`,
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
    solution: `**a)** Ta có $\\sqrt{3}x^2 - 2x - \\sqrt{3} = 0$ ($a = \\sqrt{3}; b = -2; c = -\\sqrt{3}$).

Ta có $\\Delta = b^2 - 4ac = (-2)^2 - 4 \\cdot \\sqrt{3} \\cdot (-\\sqrt{3}) = 4 + 12 = 16 > 0$.

Vì $\\Delta > 0$ nên phương trình có hai nghiệm phân biệt $x_1, x_2$.

**b)** Theo định lý Viète, ta có:
$$\\begin{cases} x_1 + x_2 = -\\dfrac{b}{a} = -\\dfrac{-2}{\\sqrt{3}} = \\dfrac{2}{\\sqrt{3}} \\\\ x_1x_2 = \\dfrac{c}{a} = \\dfrac{-\\sqrt{3}}{\\sqrt{3}} = -1 \\end{cases}$$

Ta có $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = \\left(\\dfrac{2}{\\sqrt{3}}\\right)^2 - 2(-1) = \\dfrac{4}{3} + 2 = \\dfrac{10}{3}$.

Biến đổi biểu thức $C$:
$$C = 2\\sqrt{3}x_1 - x_1^2 - x_2^2 - \\sqrt{3}(x_1 - x_2) = 2\\sqrt{3}x_1 - x_1^2 - x_2^2 - \\sqrt{3}x_1 + \\sqrt{3}x_2$$
$$C = \\sqrt{3}x_1 + \\sqrt{3}x_2 - (x_1^2 + x_2^2) = \\sqrt{3}(x_1 + x_2) - (x_1^2 + x_2^2)$$

Thế giá trị: $C = \\sqrt{3} \\cdot \\dfrac{2}{\\sqrt{3}} - \\dfrac{10}{3} = -\\dfrac{4}{3}$.`,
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
    solution: `**a)** Số học sinh nam của lớp 9A là $12 + 4 + 5 = 21$ (học sinh).

Số học sinh nữ của lớp 9A là $10 + 5 + 6 = 21$ (học sinh).

Số học sinh của lớp 9A là $21 + 21 = 42$ (học sinh).

**b)** Số phần tử của không gian mẫu là $n(\\Omega) = 42$.

Số học sinh nữ thích bóng đá là $10$ học sinh. Số học sinh nữ thích bóng rổ là $5$ học sinh.

Số học sinh nữ không thích bơi là $10 + 5 = 15$ (học sinh).

Suy ra $n(B) = 15$.

Xác suất của biến cố $B$ là $P(B) = \\dfrac{15}{42} = \\dfrac{5}{14}$.`,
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
    solution: `**a)** Gọi $x$ (m) là độ rộng của phần nằm chính giữa, độ rộng phần chạy dọc và chiều cao của hình thang ($0 < x < 1$).

Biểu diễn diện tích hệ thống phun sương theo $x$:
- Diện tích phần chạy dọc theo chiều dài (kích thước $3 \\times x$) là: $3x\\text{ (m}^2)$.
- Diện tích phần hình thang cân (đáy lớn $2$ m, đáy nhỏ $x$ m, chiều cao $x$ m) là: $\\dfrac{(2 + x)x}{2} = x + 0,5x^2\\text{ (m}^2)$.
- Chiều cao của phần nằm chính giữa là $2 - x - x = 2 - 2x$ (m).
- Diện tích phần nằm chính giữa (kích thước $x \\times (2 - 2x)$) là: $x(2 - 2x) = 2x - 2x^2\\text{ (m}^2)$.

Tổng diện tích hệ thống phun sương là:
$$S_{\\text{HT}} = 3x + (x + 0,5x^2) + (2x - 2x^2) = 6x - 1,5x^2\\text{ (m}^2)$$

Vậy biểu thức diện tích hệ thống phun sương là $S_{\\text{HT}} = -1,5x^2 + 6x\\text{ (m}^2)$.

**b)** Tính diện tích phần trồng rau khi $x = 0,6$:

Diện tích cả khu vườn là $3 \\cdot 2 = 6\\text{ (m}^2)$.

Diện tích phần trồng rau được tính theo công thức:
$$S_{\\text{Rau}} = 6 - S_{\\text{HT}} = 6 - (6x - 1,5x^2) = 1,5x^2 - 6x + 6$$

Thay $x = 0,6$ vào biểu thức trên, ta có:
$$S_{\\text{Rau}} = 1,5 \\cdot (0,6)^2 - 6 \\cdot 0,6 + 6 = 2,94\\text{ (m}^2)$$

Vậy khi $x = 0,6$ thì diện tích phần trồng rau là $2,94\\text{ (m}^2)$.`,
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
    solution: `**a)** Bán kính đáy của bồn nước hình trụ là $r = 1,6 : 2 = 0,8$ (m).

Thể tích của bồn nước hình trụ là:
$$V = \\pi r^2 h \\approx 3,14 \\cdot (0,8)^2 \\cdot 2,3 = 4,62208\\text{ (m}^3)$$

Vậy thể tích của bồn nước là $4,62208\\text{ m}^3$.

**b)** Đổi $10\\text{ cm} = 0,1\\text{ m}$.

Thể tích nước có trong bồn khi mực nước bằng $20\\%$ dung tích bồn là:
$$V_1 = 20\\% \\cdot V = 0,2 \\cdot 4,62208 = 0,924416\\text{ (m}^3)$$

Chiều cao của mực nước khi nước cách nắp bồn $10$ cm là: $h_2 = 2,3 - 0,1 = 2,2$ (m).

Thể tích nước trong bồn khi nước cách nắp bồn $10$ cm là:
$$V_2 = \\pi r^2 h_2 \\approx 3,14 \\cdot (0,8)^2 \\cdot 2,2 = 4,42112\\text{ (m}^3)$$

Thể tích nước cần bơm thêm vào bồn là:
$$V_{\\text{bơm}} = V_2 - V_1 = 4,42112 - 0,924416 = 3,496704\\text{ (m}^3)$$

Đổi $3,496704\\text{ m}^3 = 3\\,496,704$ lít.

Thời gian bơm nước là:
$$t = \\dfrac{3\\,496,704}{1\\,086} \\cdot 60 \\approx 193,188\\text{ (phút)}$$

Làm tròn đến phút, ta được $193$ phút. Vậy thời gian từ lúc máy bơm tự bật đến lúc ngắt điện là $193$ phút.`,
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
    solution: `**a) Chứng minh rằng: $\\dfrac{x}{y} = \\dfrac{AB + BM}{AC + CM}$.**

Gọi $t_1$ (h) là thời gian từ lúc xuất phát đến khi hai bạn gặp nhau lần thứ nhất tại $M$.

Trong thời gian $t_1$: Quãng đường Trọng chạy được là $S_T = AB + BM$. Quãng đường Quốc chạy được là $S_Q = AC + CM$.

Vì vận tốc của Trọng là $x$ và của Quốc là $y$ không đổi nên ta có:
$$x = \\dfrac{S_T}{t_1} = \\dfrac{AB + BM}{t_1} \\quad \\text{và} \\quad y = \\dfrac{S_Q}{t_1} = \\dfrac{AC + CM}{t_1}$$

Suy ra $\\dfrac{x}{y} = \\dfrac{x \\cdot t_1}{y \\cdot t_1} = \\dfrac{AB + BM}{AC + CM}$.

**b) Tính độ dài các cạnh của khuôn viên đó.**

Gọi $a$ (m) là độ dài cạnh góc vuông $AB$ và $AC$ ($a > 200$).

Tam giác $ABC$ vuông cân tại $A$ nên $BC = \\sqrt{AB^2 + AC^2} = \\sqrt{a^2 + a^2} = a\\sqrt{2}$ (m).

Ta có $CM = BC - BM = a\\sqrt{2} - 600$ (m).

Theo câu a, ta có tỉ số vận tốc:
$$\\dfrac{x}{y} = \\dfrac{a + 600}{a + a\\sqrt{2} - 600} \\quad (1)$$

Trong khoảng thời gian từ lần gặp thứ nhất ($M$) đến lần gặp thứ hai ($N$), hai bạn chạy với cùng vận tốc như ban đầu.

Quãng đường Trọng chạy tiếp từ $M$ đến $N$ (theo chiều $M \\to C \\to A \\to N$) là:
$$S'_T = MC + CA + AN = (a\\sqrt{2} - 600) + a + 200 = a\\sqrt{2} + a - 400\\text{ (m)}$$

Quãng đường Quốc chạy tiếp từ $M$ đến $N$ (theo chiều $M \\to B \\to N$) là:
$$S'_Q = MB + BN = 600 + (AB - AN) = 600 + a - 200 = a + 400\\text{ (m)}$$

Suy ra tỉ số vận tốc là:
$$\\dfrac{x}{y} = \\dfrac{S'_T}{S'_Q} = \\dfrac{a\\sqrt{2} + a - 400}{a + 400} \\quad (2)$$

Từ $(1)$ và $(2)$ ta có phương trình:
$$\\dfrac{a + 600}{a\\sqrt{2} + a - 600} = \\dfrac{a\\sqrt{2} + a - 400}{a + 400} \\implies (a + 600)(a + 400) = (a\\sqrt{2} + a - 600)(a\\sqrt{2} + a - 400)$$

Giải phương trình ta được $a = 500\\sqrt{2}$ (nhận).

Độ dài các cạnh góc vuông là $AB = AC = 500\\sqrt{2} \\approx 707$ (m).

Độ dài cạnh huyền là $BC = 500\\sqrt{2} \\cdot \\sqrt{2} = 1000$ (m).

Vậy độ dài các cạnh của khuôn viên là $AB = AC \\approx 707$ m; $BC = 1000$ m.`,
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
    solutionImage: "/math/c4-d3-b7-sol.png",
    solution: `**a) Chứng minh $4$ điểm $B, M, K, C$ cùng thuộc một đường tròn và $BH \\perp AD$.**

Ta có $\\widehat{AMB} = 90^\\circ$ (góc nội tiếp chắn nửa đường tròn đường kính $AB$).

$\\triangle KMB$ vuông tại $M$ (do $\\widehat{KMB} = \\widehat{AMB} = 90^\\circ$) suy ra $\\triangle KMB$ nội tiếp đường tròn đường kính $KB$. $(1)$

$\\triangle KCB$ vuông tại $C$ (do $Cx \\perp AB$) suy ra $\\triangle KCB$ nội tiếp đường tròn đường kính $KB$. $(2)$

Từ $(1)$ và $(2)$ suy ra $4$ điểm $K, M, B, C$ cùng thuộc một đường tròn đường kính $KB$.

Trong $\\triangle ABD$ có hai đường cao $DC$ và $AM$ cắt nhau tại $K$. Suy ra $K$ là trực tâm của $\\triangle ABD$. Suy ra $BK \\perp AD$ tại $H$ nên $BH \\perp AD$.

**b) Chứng minh $NK = NM$ và $AK \\cdot AM = R^2$.**

*Chứng minh $NK = NM$:*

Ta có $MN$ là tiếp tuyến của $(O)$ nên $\\widehat{NMO} = 90^\\circ$. Suy ra $\\widehat{NMK} + \\widehat{KMO} = 90^\\circ$.

Vì $\\triangle OMA$ cân tại $O$ (do $OM = OA = R$) nên $\\widehat{KMO} = \\widehat{MAO}$. Suy ra $\\widehat{NMK} + \\widehat{MAO} = 90^\\circ$.

Trong $\\triangle ACK$ vuông tại $C$, ta có $\\widehat{AKC} + \\widehat{CAK} = 90^\\circ$. Suy ra $\\widehat{NMK} = \\widehat{AKC}$.

Mà $\\widehat{AKC} = \\widehat{NKM}$ (hai góc đối đỉnh). Suy ra $\\widehat{NMK} = \\widehat{NKM}$.

Vậy $\\triangle NKM$ cân tại $N$, suy ra $NK = NM$.

*Chứng minh $AK \\cdot AM = R^2$:*

Xét $\\triangle ACK$ và $\\triangle AMB$: $\\begin{cases} \\widehat{MAB}\\text{ (góc chung)} \\\\ \\widehat{ACK} = \\widehat{AMB} = 90^\\circ \\end{cases} \\implies \\triangle ACK \\backsim \\triangle AMB$ (g-g) $\\implies \\dfrac{AC}{AM} = \\dfrac{AK}{AB} \\implies AK \\cdot AM = AC \\cdot AB$.

Vì $C$ là trung điểm $OA$ nên $AC = \\dfrac{OA}{2} = \\dfrac{R}{2}$. Ta có $AK \\cdot AM = \\dfrac{R}{2} \\cdot 2R = R^2$.

Vậy $AK \\cdot AM = R^2$.

**c) Tính diện tích $\\triangle ABD$ theo $R$.**

Xét $\\triangle OCI$ vuông tại $C$ (do $Cx \\perp AB$):
$$CI^2 = OI^2 - OC^2 = R^2 - \\left(\\dfrac{R}{2}\\right)^2 = R^2 - \\dfrac{R^2}{4} = \\dfrac{3R^2}{4} \\implies CI = \\dfrac{R\\sqrt{3}}{2}$$

Vì $K$ là trung điểm $CI$ nên $CK = \\dfrac{CI}{2} = \\dfrac{R\\sqrt{3}}{4}$.

Xét $\\triangle ACK$ và $\\triangle DCB$:
$$\\begin{cases} \\widehat{ACK} = \\widehat{DCB} = 90^\\circ \\\\ \\widehat{CAK} = \\widehat{CDB}\\text{ (cùng phụ với } \\widehat{ABC}\\text{)} \\end{cases} \\implies \\triangle ACK \\backsim \\triangle DCB\\text{ (g-g)}$$
$$\\implies \\dfrac{AC}{DC} = \\dfrac{CK}{CB} \\implies DC = \\dfrac{AC \\cdot CB}{CK}$$

Ta có $CB = OB + OC = R + \\dfrac{R}{2} = \\dfrac{3R}{2}$.

Suy ra $DC = \\dfrac{\\frac{R}{2} \\cdot \\frac{3R}{2}}{\\frac{R\\sqrt{3}}{4}} = \\dfrac{3R^2}{4} \\cdot \\dfrac{4}{R\\sqrt{3}} = R\\sqrt{3}$.

Diện tích $\\triangle ABD$ là:
$$S_{ABD} = \\dfrac{1}{2} \\cdot DC \\cdot AB = \\dfrac{1}{2} \\cdot R\\sqrt{3} \\cdot 2R = R^2\\sqrt{3}$$`,
  },
];
