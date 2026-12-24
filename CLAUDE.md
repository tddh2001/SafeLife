# CLAUDE.md

Hướng dẫn cho Claude khi làm việc trong dự án SafeLife. Yêu cầu sản phẩm đầy đủ nằm ở `PRD.md`; đọc phần liên quan trước khi làm tính năng mới.

**Khi bắt đầu phiên làm việc mới, đọc `docs/HANDOFF.md`** để biết bối cảnh, phản hồi của người dùng và việc đang dở. Cập nhật file đó khi có quyết định mới hoặc xong một việc lớn.

## Dự án là gì

SafeLife là web app giúp học sinh THCS luyện xử lý tình huống nguy hiểm qua **mô phỏng rẽ nhánh kiểu point & click**. Trọng tâm là thứ tự hành động: làm gì trước, làm gì sau, khi nào tìm người giúp.

- Ngôn ngữ giao diện: tiếng Việt. Gọi người chơi là "em".
- Bản chơi thử để tham khảo lối chơi, hình vẽ và mã: `docs/prototype.html`, hoặc https://claude.ai/artifact/1uPmzVNhQ4nPGT6SkVdtaD (một file HTML, lưu tiến độ bằng localStorage, chưa có Supabase và OpenAI).

## Trạng thái

Đã có đủ các màn MVP (đăng nhập, đăng ký, bản đồ, màn chơi + kết thúc + An, bộ sưu tập, hồ sơ, cài đặt) và tình huống "Khói ở hành lang" (48 màn, 16 kết thúc) chạy từ `scenarios.json`. Tiến độ lưu trên Supabase. Hai tình huống MVP còn lại chưa soạn. `/api/coach` vẫn trả 501 (MVP không gọi AI). Cập nhật mục này khi trạng thái thay đổi.

## Quy tắc không được phá

### Lối chơi

1. **Không làm game "chọn đúng đồ vật để qua màn".** Mỗi lựa chọn chuyển sang màn hình mới, diễn tiếp bằng hoạt cảnh và dẫn tới một kết thúc.
2. **Không báo đúng/sai giữa chừng.** Hậu quả thể hiện qua diễn biến. Trợ lý An chỉ nhận xét ở kết thúc.
3. Từ kết thúc chưa an toàn, người chơi quay lại được lúc quyết định, với đúng trạng thái lúc đó.
4. Màn hình không được đứng yên: nhân vật có cử động, lựa chọn quan trọng có hoạt cảnh và âm thanh. Luôn có nút bật/tắt chuyển động và âm thanh; mặc định theo `prefers-reduced-motion`.
5. Không dùng hình ảnh gây sốc (máu, thương tích, người chết). Mọi nhân vật đều được cứu.

### Nội dung an toàn

1. **Không tự bịa hướng dẫn an toàn.** Nội dung mới phải ghi nguồn và để trạng thái `draft`.
2. Bản dự thi không cần người có chuyên môn duyệt, nên được hiển thị nội dung `draft`. Nếu sau này triển khai thật ở trường thì phải duyệt trước khi hiển thị.
3. Số khẩn cấp: 111 bảo vệ trẻ em, 112 khẩn cấp chung, 113 công an, 114 cháy và cứu nạn, 115 cấp cứu y tế.

### AI

1. **Kịch bản và luật quyết định mức an toàn. AI không bao giờ quyết định.** AI chỉ hiểu câu em gõ và diễn đạt.
2. Cái gì tính bằng luật hoặc soạn trước được thì không gọi AI.
3. AI luôn trả JSON theo schema cố định. Kiểm tra lại JSON ở server; lỗi hoặc quá thời gian chờ thì dùng lời soạn sẵn.
4. Mã kết thúc, mã kỹ năng, mã lý do do AI trả về phải nằm trong danh sách cho phép.
5. Dấu hiệu em gặp nguy hiểm thật: dừng game, hiện màn hình hỗ trợ soạn sẵn. Không để AI tự viết phần này.

### Bảo mật và dữ liệu trẻ em

1. **Không bao giờ đặt API key OpenAI trong mã phía trình duyệt hoặc commit vào git.** Key chỉ nằm trong biến môi trường `OPENAI_API_KEY` của Vercel; ở máy thì trong `.env.local` (đã được git bỏ qua).
2. Không gửi tên, email, trường, địa chỉ của học sinh tới OpenAI.
3. Không lưu và không ghi log nguyên văn câu học sinh gõ. Chỉ lưu mã đã phân loại.
4. Ô nhập tự do mặc định **tắt**. Người dùng từ 10 tuổi trở lên nên có em dưới 13 tuổi (`PRD.md`, mục 2 và 12); chỉ bật khi đã đáp ứng ràng buộc ở `PRD.md` mục 9.
5. Supabase: bật Row Level Security cho mọi bảng, mỗi học sinh chỉ đọc/ghi dữ liệu của mình.
6. Trình duyệt chỉ được dùng khóa công khai (anon/publishable) của Supabase, và **không viết cứng trong mã**: lấy từ `GET /api/config`, giá trị nằm trong biến môi trường `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` (Vercel; ở máy là `.env.local`). Khóa `service_role` chỉ nằm trong biến môi trường của Vercel, không bao giờ ở mã phía trình duyệt hoặc trong git.
7. Chữ do người dùng hoặc AI tạo ra phải hiển thị bằng `textContent`, không dùng `innerHTML`.

## Công nghệ

- Frontend: HTML, JavaScript thuần (ES modules), không framework, không bundler. Giao diện dùng **Tailwind CSS qua CDN** (`cdn.tailwindcss.com/3.4.16`; người dùng chọn 24/12/2026 để bám mã Stitch; CDN in cảnh báo "không dùng cho production" trên console, đã biết). Màu chỉ dùng token trong `src/assets/js/tailwind.config.js` (`bg card line ink muted primary ...`), không viết mã hex, để giao diện tối hoạt động. Font Be Vietnam Pro và biểu tượng Material Symbols Rounded từ Google Fonts. Thư viện JS duy nhất: `supabase-js@2.49.4` từ jsdelivr.
- Thiết kế giao diện app: Stitch, project "SafeLife - MVP UI" (xem `docs/HANDOFF.md`). Stitch **chỉ** làm giao diện; kịch bản, hình vẽ và hoạt cảnh trong tình huống do Claude làm.
- Đồ họa: SVG vẽ bằng mã. Hoạt cảnh: CSS và Web Animations API. Âm thanh: Web Audio API.
- Backend và hosting: Vercel (Vercel Functions trong `api/`).
- Tài khoản và lưu trữ: Supabase Auth và Postgres (bản 2). MVP lưu bằng localStorage.
- AI: OpenAI API với Structured Outputs, chỉ gọi từ `src/server/services/openai.js` qua `api/coach.js`.

Hỏi trước khi thêm thư viện hoặc đổi công nghệ.

## Cấu trúc thư mục

```
SafeLife_V2/
├── api/                        # Vercel Functions, Vercel bắt buộc ở gốc
│   ├── coach.js                # POST /api/coach (chưa dùng, trả 501)
│   └── config.js               # GET /api/config: địa chỉ + khóa công khai Supabase từ biến môi trường
├── src/                        # toàn bộ mã nguồn; đây là thư mục được đưa lên web
│   ├── index.html              # cửa vào, chuyển sang /screens/login/login.html; phải nằm trong src/ để trang chủ không 404
│   ├── screens/                # mỗi màn hình một thư mục, JS riêng của màn viết ngay trong file HTML
│   │   ├── login/login.html
│   │   ├── signup/signup.html
│   │   ├── map/map.html        # bản đồ nhiệm vụ (trang chính sau đăng nhập)
│   │   ├── play/play.html      # máy chạy kịch bản, hình vẽ SVG, hoạt cảnh, âm thanh, kết thúc, An
│   │   ├── collection/collection.html
│   │   ├── profile/profile.html
│   │   └── settings/settings.html
│   ├── assets/
│   │   ├── css/style.css       # biến màu sáng/tối, lớp .icon
│   │   ├── js/
│   │   │   ├── app.js          # dùng chung: Supabase, tiến độ, cài đặt, thanh điều hướng, điểm, thói quen
│   │   │   ├── coach.js        # lời đáp soạn sẵn của An (không gọi AI)
│   │   │   └── tailwind.config.js  # token màu Tailwind; áp giao diện tối/tắt chuyển động sớm
│   │   └── data/scenarios.json # mọi tình huống, kết thúc, lý do và lời của An
│   └── server/                 # mã server, chỉ api/ import; bị chặn trên web
│       ├── services/openai.js
│       └── prompts/coach-prompt.js
├── supabase/schema.sql         # bảng, RLS, trigger, hàm record_attempt, delete_my_account
├── docs/
│   ├── HANDOFF.md
│   └── prototype.html          # bản chơi thử, chỉ để tham khảo
├── package.json, vercel.json, CLAUDE.md, PRD.md
```

- **Mã nguồn nằm trong `src/`** (người dùng yêu cầu 24/12/2026). Riêng `api/` phải ở gốc vì Vercel chỉ tìm Functions ở đó.
- **Mỗi màn hình là một thư mục** `src/screens/<tên>/<tên>.html`, JS riêng của màn viết trong thẻ `<script type="module">` ngay trong file đó; phần dùng chung giữa nhiều màn nằm trong `src/assets/js/app.js`. Chuyển màn bằng đường dẫn, phiên đăng nhập Supabase dùng chung qua localStorage.
- Giữ đúng cấu trúc này. Muốn thêm file hoặc thư mục thì hỏi trước.
- `vercel.json` đặt `"outputDirectory": "src"`: chỉ `src/` lên web, nên các file ở gốc (`CLAUDE.md`, `PRD.md`, `docs/`, `supabase/`, `.env.local`) không bị truy cập công khai.
- Đường dẫn trên web tính từ `src/`, ví dụ `/screens/login/login.html`, `/assets/css/style.css`.
- `src/server/` nằm trong thư mục lên web nên phải giữ redirect `/server/:path*` trong `vercel.json`. Thư mục nội bộ mới trong `src/` cũng phải thêm vào `redirects`. Không để khóa bí mật trong bất kỳ file nào.

## Chạy ở máy

- Cần `.env.local` (đã được git bỏ qua) có `SUPABASE_URL` và `SUPABASE_PUBLISHABLE_KEY`.
- Chạy `vercel dev` (không dùng `python -m http.server`, vì nó không chạy được `api/`).
- Kiểm tra tự động: điều khiển Chrome không giao diện qua DevTools Protocol bằng Node có sẵn (script tạm, không nằm trong dự án): đăng ký, chơi đủ 16 kết thúc khi bật chuyển động, chụp 375px/1280px, sáng/tối, rồi xóa tài khoản thử. Chạy lại cách này khi sửa màn chơi.

## Quy ước mã

- **Tách dữ liệu khỏi máy chạy.** Thêm tình huống mới chỉ cần thêm vào `scenarios.json`, hình vẽ (`SC`) và hoạt cảnh (`FILMS`) trong `play.html`, và đặt `ready: true` ở `TOPICS` trong `app.js`; không sửa phần máy chạy kịch bản.
- Kết quả chơi chỉ ghi qua hàm `record_attempt` (một lệnh, cộng dồn phía cơ sở dữ liệu, có `client_id` chống ghi trùng). Không ghi đè trực tiếp `points`, `badges`, `skills`, `progress` từ trình duyệt.
- JSON kịch bản không chứa mã JavaScript. Hoạt cảnh và hình vẽ được gọi bằng tên. Schema ở `PRD.md`, mục 8.
- Mã định danh dùng chữ thường không dấu, nối bằng gạch dưới (`smoke_corridor`, `tell_teacher`). Đã phát hành thì không đổi, vì tiến độ đã lưu phụ thuộc vào chúng.
- Mọi hoạt cảnh phải dừng được khi người chơi rời màn, và khi tắt chuyển động thì bỏ qua ngay mà câu chuyện vẫn đi tiếp.
- `localStorage` có thể lỗi hoặc trống: bọc `try/catch`.
- Vùng chạm tối thiểu 44px, dùng được bằng bàn phím, có `aria-label`. Trang không cuộn ngang ở bề rộng 360px; riêng khung cảnh rộng được phép vuốt ngang.

## Khi thêm một tình huống

1. Viết sơ đồ nhánh và danh sách kết thúc, đưa người dùng duyệt trước khi vẽ và code.
2. Ghi nguồn cho nội dung an toàn, để `reviewStatus: "draft"`.
3. Viết JSON, rồi hình vẽ, rồi hoạt cảnh.
4. Gắn nhãn hành vi cho các lựa chọn liên quan (`PRD.md`, mục 6.2).
5. Chạy kiểm tra ở mục dưới.

## Kiểm tra trước khi báo xong

- Máy chơi tự động đi qua mọi nhánh: tới được **mọi** kết thúc, không kẹt, không có lỗi trong console.
- Mọi `goto` trỏ tới màn có thật; mọi màn đều tới được.
- "Quay lại lúc quyết định" khôi phục đúng trạng thái.
- Xem trên khung máy tính và khung điện thoại 375px, giao diện sáng và tối.
- Chạy được cả khi tắt chuyển động và khi mất mạng tới AI.

Báo kết quả đúng như đã kiểm tra; phần nào chưa kiểm tra được thì nói rõ.

## Cách làm việc

- Khi người dùng nói "khoan hãy code" hoặc đang hỏi ý tưởng, chỉ trả lời, không sửa file.
- Đổi lối chơi, dữ liệu lưu trữ hoặc phạm vi thì cập nhật `PRD.md` cùng lúc.
- Trả lời bằng tiếng Việt, ngắn gọn.
