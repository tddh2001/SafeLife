# Bàn giao: những gì đã bàn trước khi chuyển sang Claude Code

Cập nhật: 24/12/2026. Yêu cầu sản phẩm nằm ở `PRD.md`, quy tắc làm việc ở `CLAUDE.md`. File này ghi bối cảnh, lý do và việc đang dở.

## Đang ở đâu (24/12/2026, sau đợt code đầu)

- Đã code đủ 7 màn theo Stitch (Tailwind CDN): login, signup, map, play (chơi + kết thúc + An), collection, profile, settings. Màn `home` đã bỏ, thay bằng `map`.
- "Khói ở hành lang" đã chuyển từ bản chơi thử sang `scenarios.json` (48 màn, 16 kết thúc, 15 × 4 lý do). Lời của An ghép từ `ack` của lý do + `why`/`question` của kết thúc, không thêm hướng dẫn an toàn mới; vẫn là `draft`.
- Nhãn hành vi đã gắn trong JSON (`tags`: solo, hesitate, go_back, no_report, follow_peer; `goodTags`: report, care, safe_route, calm, call). Thói quen tính trong `app.js > habits()` theo HAB-2/3.
- Supabase: bảng `profiles`, `progress`, `attempts`; hàm `record_attempt` (ghi một lệnh, cộng dồn, chống trùng bằng `client_id`), `delete_my_account`. SQL đầy đủ ở `supabase/schema.sql`.
- Đã kiểm tra trên Chrome không giao diện (DevTools Protocol): đăng ký → bản đồ → chơi; máy chơi tự động tới 16/16 kết thúc khi bật chuyển động, không lỗi console; quay lại lúc quyết định đúng màn; chọn lý do → An trả lời; không cuộn ngang ở 360/375px; giao diện tối. Dữ liệu Supabase sau 16 kết thúc: đúng 16 lượt, 550 điểm.
- Lỗi đã gặp và sửa: rời trang ngay sau kết thúc làm hủy các lệnh ghi nối tiếp, và trình duyệt ghi đè dữ liệu cũ → gộp thành `record_attempt`. Chrome gửi lại yêu cầu `keepalive` khi rời trang → ghi trùng → thêm `client_id`.
- Chưa deploy Vercel; chưa chạy `vercel dev` (CLI chưa đăng nhập). Hai tình huống MVP còn lại chưa soạn (cần duyệt sơ đồ nhánh trước). Chưa có giao diện tối trên Stitch (code thì đã có).

## Bản đồ (24/12/2026)

- Người dùng chê bản đồ dạng thẻ, muốn "bản đồ đúng nghĩa, giống Duolingo". Đã đổi `src/screens/map/map.html` thành con đường uốn lượn: mỗi chủ đề là một chặng có dải tiêu đề, tình huống là nút tròn zigzag, đoạn đã qua tô màu, nút tiếp theo có vòng sáng + chữ "Bắt đầu" + An đứng cạnh, bấm nút hiện thẻ nhỏ (Bắt đầu/Chơi lại hoặc lý do khóa). Máy tính có cột thông tin bên phải. Hình vẽ tự làm, không chép giao diện Duolingo.
- Stitch đã có màn mới "03 Bản đồ nhiệm vụ (con đường) - Mobile" và "- Desktop". Hai màn "03 Bản đồ nhiệm vụ" dạng thẻ cũ vẫn còn trong project, có thể xóa tay.

## Quá trình và phản hồi của người dùng

1. Bản đầu: tìm 4 dấu hiệu, chạm đúng đồ vật để đi tiếp. Người dùng chê **đứng yên, chán**.
2. Bản hai: thêm hoạt cảnh và âm thanh. Người dùng nói **sai hướng**: "không phải game chọn đồ vật là qua màn, mà là giả lập tình huống". Ví dụ họ đưa: chọn nút báo cháy thì chuyển sang màn hình chuông đang reo, và tình huống đó có kết thúc riêng.
3. Bản ba (`docs/prototype.html`): mô phỏng rẽ nhánh. Người dùng chưa xác nhận hẳn bằng lời, nhưng đã đi tiếp sang phần AI và tài liệu.
4. AI: đưa ra 3 nhóm ý tưởng, người dùng chọn **nhóm 2 "AI sau tình huống"** (PRD mục 6.2 và 7). Nhóm 1 (tự gõ lời gọi 114, nhân vật phản ứng) và nhóm 3 (soạn tình huống, tóm tắt lớp) chưa được chọn.
5. Cấu trúc thư mục hiện tại do người dùng đưa ra, backend trên Vercel. "Coach" trong tên file chính là Trợ lý An.

## Việc tiếp theo (đề xuất, chưa được duyệt)

1. Chuyển "Khói ở hành lang" từ `docs/prototype.html` vào khung: kịch bản ra `scenarios.json`, phần còn lại vào `app.js` và `style.css`.
2. An hỏi ngược bằng lý do có sẵn, khoảng 60 lời khuyên (15 kết thúc × 4 lý do).
3. Gắn nhãn hành vi và hiện thói quen trong Hồ sơ.
4. Tình huống "Lạc ở nơi đông người".

## File cũ đã dọn

24/12/2026: người dùng đồng ý, đã xóa các khung trống từ cấu trúc cũ (`functions/`, `tests/`, `firebase.json`, `firestore.rules`, `public/index.html`, các file JS cũ, các thư mục con trong `public/js/` và `public/data/`). Khi làm Supabase ở bản 2 sẽ cần file SQL tạo bảng và chính sách RLS: hỏi người dùng chỗ đặt và thêm vào `redirects` của `vercel.json`.

## Quyết định đã chốt (24/12/2026)

- Người dùng từ 10 tuổi trở lên, tức có em dưới 13 tuổi: ô tự gõ giữ tắt, MVP chỉ dùng lý do có sẵn.
- App dùng để dự thi.
- Dùng **Supabase** (Auth, Postgres) để lưu tài khoản và tiến độ, vẫn ở bản 2. Ban đầu chốt Firebase, cùng ngày người dùng đổi sang Supabase.
- Supabase cần thư viện `supabase-js`; vì không có bundler nên sẽ nạp bản ES module từ CDN. Hỏi người dùng trước khi thêm.
- Bản dự thi không cần người có chuyên môn duyệt nội dung; vẫn ghi nguồn và để `draft`.
- Hạn nộp: người dùng nói chưa cần quan tâm, đừng hỏi lại.
- Người dùng nói **chưa làm** việc 1 bên dưới; chờ lệnh.

## Đăng nhập (24/12/2026)

- Người dùng chọn: tên đăng nhập + mật khẩu, **bắt buộc** đăng nhập, nạp `supabase-js@2.49.4` từ jsdelivr, SQL ở `supabase/schema.sql`. Chi tiết ở PRD DATA-6 đến DATA-8.
- Email nội bộ `<tên>@safelife.invalid`. Khi "Confirm email" còn bật, Supabase trả `email_address_invalid` (nó cố gửi thư). Phải tắt ở Authentication > Sign In / Providers > Email.
- Người dùng đã tắt "Confirm email".
- 24/12/2026 người dùng yêu cầu: **bỏ nút "Em đang cần giúp thật"** (đã gỡ khỏi mọi màn, CLAUDE.md, PRD PLAY-9), và **không để khóa Supabase trong HTML**. Giờ màn hình gọi `GET /api/config` (`api/config.js`) đọc `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` từ biến môi trường; ở máy là `.env.local`, chạy bằng `vercel dev`. Trên Vercel phải thêm 2 biến này.
- 24/12/2026 người dùng yêu cầu: **mỗi màn hình một thư mục**, JS viết trong file HTML của màn. Đã đổi sang `screens/<tên>/<tên>.html`. `src/assets/js/app.js` và `coach.js` giờ chỉ là khung; khi chuyển kịch bản từ bản chơi thử cần hỏi người dùng máy chạy kịch bản và Trợ lý An đặt ở đâu (vd. `src/screens/play/`).
- 24/12/2026 người dùng yêu cầu: **mã nguồn phải nằm trong `src/`**. Đã chuyển: `src/index.html`, `src/screens/`, `src/assets/` (thay `public/`), `src/server/` (thay `src/services`, `src/prompts`). `vercel.json`: `outputDirectory` = `src`, chặn `/server/*`. `api/` vẫn ở gốc vì Vercel bắt buộc.
- Chưa làm: gộp tiến độ localStorage lên tài khoản (DATA-5), xóa dữ liệu (DATA-3), bảng `progress`, `attempts`.

## Stitch (24/12/2026)

- **Phân công (người dùng chốt):** Stitch chỉ thiết kế giao diện app (khung, thẻ, nút, điều hướng). Kịch bản, hình vẽ cảnh/nhân vật và hoạt cảnh trong tình huống do Claude làm (SVG + CSS/WAAPI như bản chơi thử). Trong Stitch, vùng cảnh để trống "Khung cảnh (app tự vẽ)".
- Project dùng: **"SafeLife - MVP UI"**, id `13659101917244170587`, design system "SafeLife" `assets/10749226617249111522` (màu chính khóa #1f6feb; mức: An toàn #2e9e6a, Chưa tối ưu #e8a317, Nguy hiểm #d64545; khóa #aab3bb; font Be Vietnam Pro).
- 9 màn × điện thoại + máy tính: 01 Đăng nhập, 02 Đăng ký, 03 Bản đồ nhiệm vụ, 04 Màn chơi tình huống, 05 Kết thúc - An hỏi, 06 An trả lời, 07 Bộ sưu tập kết thúc, 08 Hồ sơ kỹ năng, 09 Cài đặt. Màn đăng nhập máy tính đang mang tên nhầm "01 Đăng nhập - Mobile" (khổ 2560, id `5cb2c117…`), Stitch tạo màn đầu tiên luôn ra khổ máy tính; cần đổi tên tay.
- Chưa thiết kế: giao diện tối (NFR-5), "Nếu như..." và màn hỗ trợ SAFE-3 (bản 2).
- Project cũ "FoodWise - MVP UI" (`15168479277374887851`) tạo nhầm tên, bỏ.

## Câu hỏi đang chờ người dùng

- Câu 5 ở PRD mục 12 (ngưỡng mở khóa và thói quen). Không gấp.

## Đọc mã bản chơi thử

Tất cả nằm trong một thẻ `<script>` của `docs/prototype.html`:

| Tên | Là gì |
|---|---|
| `N` | Các màn: `art`, `who`, `text`, `film`, và một trong `on` / `opts` / `next` / `end` |
| `E` | Kết thúc: mức, tên, vì sao, câu hỏi gợi mở, cách tốt hơn, kỹ năng, màn quay lại |
| `SC` | Hàm vẽ SVG cho từng cảnh, khung 1000×560 |
| `FILM` | Hoạt cảnh dùng chung; hoạt cảnh riêng nằm trong `film` của từng màn |
| `person()` | Vẽ nhân vật có tay, chân, mắt cử động |
| `go`, `say`, `at`, `burst`, `shake`, `hop`, `cough` | Đi lại, bong bóng thoại, khói bùng, rung màn hình, nhảy, ho |
| `sfx`, `loop` | Âm thanh bằng Web Audio |
| `show`, `pick`, `ending`, `rewind` | Máy chạy kịch bản |
| `G`, `P` | Trạng thái lượt chơi; tiến độ lưu ở khóa localStorage `safelife` |

`N` đang chứa hàm JavaScript, nên khi đưa vào JSON phải đổi điều kiện sang dạng `if` / `set` như PRD mục 8. Phần `window.claude` chỉ dùng cho trang trên claude.ai, bỏ khi chuyển sang app thật.

## Lỗi đã gặp, tránh lặp lại

- `transform-box: fill-box` đặt cho mọi phần tử con của nhân vật làm lệch các nhóm có thuộc tính `transform`, tay bị rời khỏi người. Chỉ đặt cho phần tử có hoạt cảnh CSS.
- Khung chạm `.ring` phải trong suốt mặc định, nếu không sẽ hiện ô đen khi cảnh không còn tương tác.
- Bong bóng thoại phải nằm trên lớp khói.
- Mỗi hoạt cảnh giữ một mã lượt (`T`); người chơi rời màn thì hoạt cảnh cũ không được chạy tiếp.
- Kiểm tra bằng Playwright: khói luôn chuyển động nên lệnh chờ "phần tử đứng yên" bị treo. Gửi sự kiện click trực tiếp hoặc tắt chuyển động.
- Trên điện thoại: cảnh rộng cho vuốt ngang, cảnh cận cắt vừa khung nên vật quan trọng phải nằm ở giữa (x từ 150 tới 850).

## Nguồn nội dung an toàn đã dùng

- [Tiền Phong: Kỹ năng thoát hiểm khi cháy ở trường học](https://tienphong.vn/ky-nang-thoat-hiem-cho-hoc-sinh-khi-xay-ra-chay-o-truong-hoc-post1891756.tpo). Bài chủ yếu hướng dẫn cho nhà ở, không có quy trình riêng cho trường.
- [Các số điện thoại khẩn cấp](https://www.viettablet.com/so-dien-thoai-khan-cap)

Một số chi tiết trong kịch bản (chèn khăn ướt, kính rơi, tay nắm cửa nóng) chưa có nguồn đi kèm, cần tìm nguồn và nhờ người có chuyên môn duyệt.
