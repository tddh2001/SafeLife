# PRD: SafeLife

| | |
|---|---|
| Phiên bản | 0.1 (bản nháp để duyệt) |
| Ngày | 24/12/2026 |
| Bản chơi thử | https://claude.ai/artifact/1uPmzVNhQ4nPGT6SkVdtaD |

Mục ghi **(đề xuất)** là chưa được chốt.

## 1. Vấn đề và mục tiêu

Học sinh có thể đã được dạy quy tắc an toàn, nhưng khi gặp tình huống cụ thể thì chưa chắc biết nên làm gì trước, làm gì sau và khi nào cần tìm người giúp.

SafeLife tạo môi trường thực hành an toàn để các em thử lựa chọn, thấy hậu quả mô phỏng và hiểu cách xử lý phù hợp.

**Mục tiêu**

- Nhận diện được rủi ro trong tình huống cụ thể.
- Chọn được hành động an toàn theo đúng thứ tự.
- Biết khi nào và báo cho ai.

**Không phải mục tiêu**

- Thay thế diễn tập thật hoặc hướng dẫn của cơ quan chuyên môn.
- Xếp hạng, so sánh học sinh với nhau.
- Làm kênh báo tin khẩn cấp thật.

## 2. Người dùng

| Người dùng | Nhu cầu |
|---|---|
| Học sinh THCS (chính) | Chơi, thử sai không sợ bị chê, thấy mình tiến bộ |
| Giáo viên (giai đoạn sau) | Biết lớp hay sai ở đâu, có tình huống để dạy |
| Người duyệt nội dung | Kiểm tra hướng dẫn an toàn trước khi phát hành |

Người dùng từ 10 tuổi trở lên (đã chốt 24/12/2026), nên **có** người dùng dưới 13 tuổi. Điều này ảnh hưởng trực tiếp tới phần AI và dữ liệu (mục 9).

## 3. Phạm vi

| Giai đoạn | Nội dung |
|---|---|
| **MVP** | Máy chạy kịch bản tách khỏi dữ liệu; 3 tình huống: khói ở hành lang, lạc nơi đông người, người lạ đáng ngờ; bản đồ; hồ sơ; An hỏi ngược bằng lý do có sẵn; phát hiện thói quen; lưu trên máy |
| **Bản 2** | Supabase Auth và Postgres (đã chốt dùng Supabase thay Firebase); Vercel Function `/api/coach` và bộ lọc an toàn; "Nếu như..."; ô "Lý do khác"; đủ 9 tình huống |
| **Bản 3 (đề xuất)** | Trang giáo viên, công cụ soạn tình huống, ôn tập giãn cách |

## 4. Bản đồ nhiệm vụ

| Chủ đề | Tình huống | Trạng thái |
|---|---|---|
| Trường học | Khói ở hành lang | Có trong bản chơi thử |
| Trường học | Bạn bị ngất giờ thể dục | Chưa soạn |
| Trường học | Khi bị bắt nạt | Chưa soạn |
| Giao thông | Qua đường khuất tầm nhìn | Chưa soạn |
| Giao thông | Gặp tai nạn trên đường | Chưa soạn |
| Giao thông | An toàn trên xe đưa đón | Chưa soạn |
| Tự bảo vệ | Lạc ở nơi đông người | Chưa soạn, MVP |
| Tự bảo vệ | Người lạ đáng ngờ | Chưa soạn, MVP |
| Tự bảo vệ | Khi bị bám theo | Chưa soạn |

**Yêu cầu**

- **MAP-1:** Tình huống đầu của mỗi chủ đề mở sẵn (đề xuất, để MVP chơi được cả 3 tình huống).
- **MAP-2:** Tình huống kế tiếp trong chủ đề mở khi đạt kết thúc an toàn của tình huống trước.
- **MAP-3:** Mỗi tình huống hiện số kết thúc đã mở trên tổng số.

## 5. Lối chơi

### 5.1 Vòng chơi

1. Vào cảnh, nhân vật và lời dẫn nêu tình huống.
2. Em chạm vào người, đồ vật hoặc chọn câu nói.
3. Màn hình chuyển sang cảnh mới, hoạt cảnh diễn ra hậu quả.
4. Câu chuyện đi tiếp tới lựa chọn sau hoặc tới kết thúc.
5. Ở kết thúc: tên kết thúc, mức an toàn, An trò chuyện, con đường em đã đi.
6. Em quay lại lúc quyết định, chơi lại từ đầu hoặc xem bộ sưu tập kết thúc.

### 5.2 Yêu cầu

- **PLAY-1:** Mỗi lựa chọn dẫn tới một màn hình hoặc hoạt cảnh khác, không chỉ hiện thông báo.
- **PLAY-2:** Không hiện đúng/sai trước khi tới kết thúc.
- **PLAY-3:** Lựa chọn trước ảnh hưởng về sau (ví dụ: bỏ qua em nhỏ thì kết thúc khác đi).
- **PLAY-4:** Kết thúc có 3 mức: `safe` (An toàn), `sub` (Chưa tối ưu), `danger` (Nguy hiểm).
- **PLAY-5:** "Quay lại lúc quyết định" đưa về màn đã gây ra kết thúc đó, đúng trạng thái lúc ấy.
- **PLAY-6:** Có nút bật/tắt âm thanh và chuyển động, nhớ lựa chọn cho lần sau.
- **PLAY-7:** Một lượt chơi khoảng 3–5 phút.
- **PLAY-8:** Không có cảnh gây sốc; mọi nhân vật đều được cứu.
- **PLAY-9:** ~~Nút "Em đang cần giúp thật" trên mọi màn hình.~~ Bỏ theo yêu cầu người dùng 24/12/2026.

### 5.3 Tình huống mẫu: Khói ở hành lang

Nhân vật chính là Minh, lớp 8A. Giờ ra chơi, khói len ra từ kho thiết bị tầng 3.

**Đường tới kết thúc an toàn:** báo động (chuông, cô giáo hoặc hô to) → cầu thang không có khói → dắt em nhỏ → cúi thấp đi xuống → báo cô thiếu bạn Nam → gọi 114, báo đủ thông tin.

| Mã | Kết thúc | Mức | Do lựa chọn |
|---|---|---|---|
| `best` | Cả lớp đủ mặt | An toàn | Đi đúng các bước trên |
| `sot` | Suýt quên một người | Chưa tối ưu | Đúng các bước nhưng bỏ qua em nhỏ |
| `imlang` | Lời chưa kịp nói | Chưa tối ưu | Không dám báo cô |
| `goi1` | Cuộc gọi trong khói | Chưa tối ưu | Đứng gọi điện ngay trong hành lang |
| `mot` | Thoát một mình | Chưa tối ưu | Chạy xuống mà không báo ai |
| `vs` | Ô cửa sổ nhỏ | Chưa tối ưu | Trốn vào nhà vệ sinh, gọi qua cửa sổ |
| `pho` | Cái tên bị thiếu | Chưa tối ưu | Bỏ về nhà, không điểm danh |
| `lua` | Cánh cửa mở nhầm | Nguy hiểm | Mở cửa kho đang cháy |
| `toma` | Ba người tò mò | Nguy hiểm | Theo bạn lại gần xem |
| `quay` | Đoạn video 20 giây | Nguy hiểm | Đứng quay video |
| `tm` | Kẹt giữa hai tầng | Nguy hiểm | Đi thang máy |
| `mu` | Lạc trong khói | Nguy hiểm | Đi vào cầu thang đầy khói |
| `cap` | Chiếc cặp | Nguy hiểm | Quay lên lấy cặp |
| `chen` | Cú ngã dây chuyền | Nguy hiểm | Chen lấn trên cầu thang |
| `sanh` | Người thứ hai mắc kẹt | Nguy hiểm | Chạy vào tìm Nam |
| `kinh` | Mảnh kính vỡ | Nguy hiểm | Đứng sát tòa nhà |

Nội dung này **chưa được cơ quan chuyên môn duyệt**.

## 6. Hồ sơ kỹ năng

### 6.1 Kỹ năng, điểm và huy hiệu

- **PRO-1:** Theo dõi 5 kỹ năng: nhận diện rủi ro (`risk`), giữ bình tĩnh (`calm`), làm đúng thứ tự (`order`), tìm trợ giúp (`help`), giúp người khác an toàn (`care`).
- **PRO-2:** Điểm kinh nghiệm: kết thúc an toàn mới 100, kết thúc khác mới 30, kết thúc đã gặp 5. Mỗi 100 điểm lên một cấp.
- **PRO-3:** Hiện tình huống đã hoàn thành, số lần lựa chọn chưa phù hợp, chủ đề nên luyện lại.
- **PRO-4:** Bộ sưu tập kết thúc: kết thúc chưa gặp hiện là "Chưa mở", không lộ nội dung.
- **PRO-5:** Không có bảng xếp hạng.

| Huy hiệu | Điều kiện |
|---|---|
| Mắt tinh | Chọn được lối ra an toàn và đi hết tình huống |
| Bình tĩnh | Đạt kết thúc an toàn, không gặp kết thúc xấu nào trong lượt đó |
| Gọi đúng người | Đạt kết thúc an toàn và gọi đúng số ngay lần đầu |
| Không bỏ ai lại | Dắt em nhỏ cùng ra ngoài |
| Đứng dậy sau sai lầm | Từng gặp kết thúc xấu rồi đạt kết thúc an toàn |
| Nhà khám phá | Mở 8 kết thúc khác nhau |

Điều kiện hiện viết theo tình huống khói; cần tổng quát hóa khi có thêm tình huống.

### 6.2 Phát hiện thói quen

Tính bằng luật, không để AI suy đoán.

| Nhãn | Nghĩa | Ví dụ trong tình huống khói |
|---|---|---|
| `solo` | Tự xử lý một mình | Mở cửa kho, chạy vào tìm Nam |
| `hesitate` | Chần chừ | Nói "không có gì ạ" với cô |
| `go_back` | Quay lại chỗ nguy hiểm | Lên lấy cặp |
| `no_report` | Quên báo người lớn | Bỏ về nhà |
| `follow_peer` | Làm theo bạn | "Ừ, lại xem thử!" |

- **HAB-1:** Mỗi lựa chọn có thể có 0 hoặc nhiều nhãn. Lưu cả lần xử lý tốt để nêu điểm mạnh.
- **HAB-2:** Chỉ tính **lượt chơi đầu tiên** của mỗi tình huống, vì các lượt sau em có thể cố tình chọn sai để sưu tầm kết thúc (đề xuất).
- **HAB-3:** Chỉ kết luận khi một nhãn xuất hiện từ 3 lần, trong ít nhất 2 lượt được tính (đề xuất).
- **HAB-4:** Hiện một điểm mạnh, một điều nên luyện, một tình huống gợi ý.
- **HAB-5:** Mô tả hành vi, không gán tính cách. Dùng "Em hay tự xử lý trước khi báo người lớn", không dùng "Em là người liều lĩnh".
- **HAB-6:** Bản MVP dùng câu soạn sẵn theo nhãn. AI diễn đạt lại là tùy chọn ở bản 2.

## 7. Tính năng AI

**Nguyên tắc:** kịch bản và luật quyết định mức an toàn. AI chỉ hiểu lời em và diễn đạt.

### 7.1 An hỏi ngược "Lúc đó em nghĩ gì?"

1. Ở kết thúc chưa an toàn, An hỏi về lựa chọn dẫn tới kết thúc.
2. Em chọn một lý do có sẵn, chọn "Lý do khác" để tự gõ (bản 2), hoặc bỏ qua.
3. An công nhận ý định, giải thích chỗ nguy hiểm, hỏi gợi mở rồi mời em quay lại.

- **ASK-1:** Mỗi kết thúc chưa an toàn có khoảng 4 lý do có sẵn, mỗi lý do có lời khuyên soạn trước. Tình huống khói cần khoảng 60 lời khuyên (15 kết thúc × 4).
- **ASK-2:** Lời khuyên có thể dùng AI viết nháp, nhưng phải dựa trên nguồn đã ghi. Bản dự thi không cần người duyệt (mục 12, câu 3).
- **ASK-3:** Bấm lý do có sẵn thì trả lời ngay, không gọi AI.
- **ASK-4 (bản 2):** Câu tự gõ được AI xếp vào một nhóm lý do; lời đáp dựa trên nội dung đã duyệt.
- **ASK-5:** Bỏ qua thì vẫn xem được lời giải thích chung.

```json
{
  "reason_code": "want_to_warn",
  "acknowledge": "Em muốn báo cho các bạn, ý đó rất tốt.",
  "explain": "Nhưng lúc quay video, cả trường vẫn chưa biết có cháy.",
  "guiding_question": "Cách nào báo cho cả trường nhanh hơn?",
  "needs_adult_help": false
}
```

### 7.2 "Nếu như..." (bản 2)

- **IF-1:** Mỗi tình huống có 2–3 câu hỏi, kèm danh sách ý đúng và ý nguy hiểm đã duyệt.
- **IF-2:** AI chỉ trả về mã các ý em đã nêu. App tính kết quả từ các mã đó.
- **IF-3:** An khen ý đúng, gợi mở một ý còn thiếu, cho trả lời thêm một lần rồi hiện đáp án đầy đủ.
- **IF-4:** Chỉ cộng điểm, không trừ điểm. Nếu có ý nguy hiểm, An phải giải thích vì sao không nên làm.

Ví dụ câu hỏi: "Nếu nút báo cháy bị hỏng?"

- Ý đúng: hô to, đập cửa các lớp, báo thầy cô, ra ngoài rồi gọi 114.
- Ý nguy hiểm: ở lại sửa nút, tự đi dập lửa.

```json
{
  "matched_ideas": ["shout", "tell_teacher"],
  "dangerous_ideas": [],
  "needs_adult_help": false
}
```

### 7.3 An toàn AI

- **SAFE-1:** Giới hạn độ dài câu nhập (đề xuất: 200 ký tự).
- **SAFE-2:** Che số điện thoại, email, địa chỉ, tên nhận diện được trước khi gửi đi.
- **SAFE-3:** Khi có dấu hiệu em đang gặp nguy hiểm thật hoặc nghĩ tới việc tự làm hại mình: dừng game, hiện màn hình hỗ trợ soạn sẵn với 111 và người lớn tin cậy.
- **SAFE-4:** JSON sai schema, mã ngoài danh sách hoặc chờ quá 6 giây (đề xuất) thì dùng lời soạn sẵn.
- **SAFE-5:** Giới hạn số lượt gọi mỗi ngày cho từng tài khoản.
- **SAFE-6:** Cho học sinh biết An là AI và có thể sai.

## 8. Dữ liệu kịch bản

Mọi tình huống nằm trong mảng `scenarios` của `src/assets/data/scenarios.json`, không chứa mã JavaScript. Lời khuyên theo lý do (mục 7.1) và câu hỏi "Nếu như..." (mục 7.2) nằm trong chính tình huống đó. Bản chơi thử đang dùng hàm trong dữ liệu, cần chuyển sang dạng này. Mỗi phần tử của mảng:

```json
{
  "id": "smoke_corridor",
  "title": "Khói ở hành lang",
  "topic": "school",
  "version": 1,
  "reviewStatus": "draft",
  "sources": [],
  "start": "hall",
  "initialState": { "smoke": 1 },
  "nodes": {
    "teacher_talk": {
      "art": "teacher_closeup",
      "speaker": "Cô Lan",
      "text": [{ "value": "Minh à, có chuyện gì thế em?" }],
      "film": "teacher_hop",
      "options": [
        { "id": "tell_teacher", "label": "Cô ơi, kho thiết bị đang có khói!",
          "goto": "bell", "set": { "told": true }, "goodTags": ["report"] },
        { "id": "say_nothing", "label": "Dạ... không có gì ạ.",
          "goto": "silent", "tags": ["hesitate"] }
      ]
    }
  },
  "endings": {
    "imlang": {
      "level": "sub", "title": "Lời chưa kịp nói", "skill": "help",
      "why": "...", "question": "...", "better": "...",
      "rewindTo": ["teacher_talk"]
    }
  }
}
```

- Một màn có **một** trong các cách đi tiếp: `hotspots`, `options`, `next`, `end`.
- `text`, `goto` và `end` có thể có nhiều phương án kèm điều kiện `if` trên trạng thái; lấy phương án đầu tiên thỏa mãn.

## 9. Kiến trúc và dữ liệu người dùng

```
Trình duyệt (HTML/CSS/JS)
  ├─ Supabase Auth + Postgres: tài khoản, tiến độ
  └─ POST /api/coach (Vercel Function): lọc → OpenAI → kiểm tra JSON → trả về
```

Các bảng (đề xuất), đều bật Row Level Security theo `user_id = auth.uid()`:

| Bảng | Nội dung |
|---|---|
| `profiles` (khóa `user_id`) | Biệt danh, nhóm tuổi, điểm, huy hiệu, kỹ năng, trạng thái đồng ý |
| `progress` (khóa `user_id`, `scenario_id`) | Kết thúc đã mở, số lượt chơi |
| `attempts` (khóa `id`, có `user_id`) | Mã các lựa chọn, kết thúc, nhãn hành vi, mã lý do, có phải lượt đầu |

- **DATA-1:** Không thu họ tên thật, địa chỉ, tên trường trong MVP.
- **DATA-2:** Không lưu nguyên văn câu em gõ.
- **DATA-3:** Học sinh hoặc phụ huynh xóa được toàn bộ dữ liệu.
- **DATA-4:** API key OpenAI và khóa `service_role` của Supabase chỉ nằm trong biến môi trường của Vercel. Trình duyệt chỉ dùng khóa công khai (publishable) của Supabase, lấy qua `GET /api/config` từ biến môi trường, không viết cứng trong mã.
- **DATA-5:** Khi chuyển từ lưu trên máy sang tài khoản, tiến độ cũ được giữ lại.
- **DATA-6 (đăng nhập, đã chốt 24/12/2026):** Bắt buộc đăng nhập mới vào bản đồ. Em đăng ký bằng tên đăng nhập (3–20 ký tự `a-z0-9_`, khuyên không dùng tên thật), mật khẩu (≥ 6 ký tự) và nhóm tuổi (`10_12`, `13_15`, `16_plus`). Trình duyệt đổi tên đăng nhập thành email nội bộ `<tên>@safelife.invalid` cho Supabase Auth; phải tắt "Confirm email". Không có tự lấy lại mật khẩu: người quản lý đặt lại trên Supabase.
- **DATA-7:** Em 10–12 tuổi phải đánh dấu "Bố mẹ hoặc thầy cô đã đồng ý"; trigger lưu `consent_at` và từ chối nếu thiếu. Cách xin đồng ý này vẫn cần người có chuyên môn pháp lý xác nhận trước khi triển khai thật.
- **DATA-9 (24/12/2026):** Tiến độ lưu trên Supabase (bảng `progress`, `attempts`). Mỗi kết thúc ghi bằng hàm `record_attempt` trong một lệnh: thêm lượt chơi, hợp kết thúc, cộng điểm, hợp huy hiệu, cộng kỹ năng; mã `client_id` chống ghi trùng. Mất mạng thì lưu hàng chờ trên máy và gửi lại. Cài đặt âm thanh/chuyển động/giao diện lưu trên máy. Em tự xóa toàn bộ dữ liệu bằng hàm `delete_my_account` (DATA-3).
- **DATA-8:** Học sinh chỉ được tự sửa `points`, `badges`, `skills` trong `profiles`; tên đăng nhập, nhóm tuổi, thời điểm đồng ý chỉ do trigger ghi. SQL ở `supabase/schema.sql`.

**Ràng buộc bên ngoài**

- OpenAI yêu cầu không xử lý dữ liệu cá nhân của trẻ dưới 13 tuổi khi chưa bật chế độ không lưu dữ liệu (zero data retention). Nguồn: [Under 18 API Guidance](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance).
- Luật Bảo vệ dữ liệu cá nhân 2025 có hiệu lực từ 01/01/2026 và có quy định riêng cho trẻ em. Cần người có chuyên môn pháp lý xác nhận cách xin đồng ý.
- Mã nguồn web nằm trong `src/`, nên đặt `outputDirectory` là `src`; Functions vẫn ở `api/` tại gốc. Nguồn: [Vercel: Configuring a Build](https://vercel.com/docs/builds/configure-a-build).

## 10. Yêu cầu chung

- **NFR-1:** Chạy trên Chrome, Edge, Safari bản mới; máy tính và điện thoại từ 360px.
- **NFR-2:** Chơi được trọn tình huống khi AI không hoạt động.
- **NFR-3:** Dùng được bằng bàn phím, có nhãn cho trình đọc màn hình, vùng chạm từ 44px.
- **NFR-4:** Tôn trọng cài đặt giảm chuyển động của máy.
- **NFR-5:** Có giao diện sáng và tối.

## 11. Tiêu chí nghiệm thu và đo lường

**MVP hoàn thành khi**

- [ ] 3 tình huống chơi được từ đầu tới mọi kết thúc, kiểm tra bằng máy chơi tự động.
- [ ] Thêm tình huống thứ ba không phải sửa máy chạy kịch bản.
- [ ] Mỗi kết thúc chưa an toàn có đủ lý do và lời khuyên.
- [ ] Thói quen chỉ hiện khi đủ dữ liệu theo HAB-3.
- [ ] Nội dung an toàn cả 3 tình huống đều ghi nguồn. Bản dự thi không cần duyệt.

**Trước khi bật ô nhập tự do**

- [ ] Khoảng 50 câu mẫu được người chấm và so với AI.
- [ ] Không bỏ sót câu nào trong nhóm nguy hiểm và nhóm kể chuyện thật.

**Đo hiệu quả học:** trước và sau khi dùng app, học sinh sắp xếp thứ tự xử lý một tình huống *chưa từng chơi*; so sánh số bước đúng. Mức tăng cần đạt sẽ đặt sau đợt thử đầu tiên.

## 12. Câu hỏi cần chốt

| # | Câu hỏi | Ảnh hưởng | Đề xuất |
|---|---|---|---|
| 1 | Người dùng có em dưới 13 tuổi không? | Ô nhập tự do, "Nếu như..." | **Đã chốt:** có, từ 10 tuổi trở lên. MVP chỉ dùng lựa chọn có sẵn; ô nhập tự do giữ tắt |
| 2 | Dùng để dự thi, làm đồ án hay triển khai ở trường? | Phạm vi, thời hạn, mức duyệt nội dung | **Đã chốt:** dự thi |
| 3 | Ai duyệt nội dung an toàn? | Ngày phát hành | **Đã chốt:** bản dự thi không cần duyệt, vẫn phải ghi nguồn. Triển khai thật thì cần nhà trường và cảnh sát PCCC duyệt |
| 4 | Đăng nhập bằng cách nào? | Dữ liệu thu thập | **Đã chốt (24/12/2026):** bắt buộc đăng nhập bằng tên đăng nhập + mật khẩu, không thu email thật (xem mục 9) |
| 5 | Quy tắc mở khóa và ngưỡng thói quen ở mục 4 và 6.2 đã hợp lý chưa? | Bản đồ, hồ sơ | Dùng như đề xuất, chỉnh sau khi thử với học sinh |
