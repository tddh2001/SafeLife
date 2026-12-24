// Trợ lý An ở phía trình duyệt: hỏi "Lúc đó em nghĩ gì?", hiện lời khuyên soạn sẵn.
// ASK-3: bấm lý do có sẵn thì trả lời ngay, không gọi AI. Mọi lời đều lấy từ
// scenarios.json (ack của lý do + why/question của kết thúc), không tự sinh nội dung an toàn.
// Không đặt API key ở đây.

// Trả về lời đáp theo schema PRD 7.1. `null` nếu mã lý do không có trong danh sách.
export function anReply(ending, reasonId) {
  const reason = (ending.reasons || []).find((r) => r.id === reasonId);
  if (!reason) return null;
  return {
    reason_code: reason.id,
    acknowledge: reason.ack,
    explain: ending.why,
    guiding_question: ending.question,
    needs_adult_help: false,
  };
}

// ASK-5: em bỏ qua thì vẫn xem được lời giải thích chung.
export function anGeneral(ending) {
  return {
    reason_code: null,
    acknowledge: null,
    explain: ending.why,
    guiding_question: ending.question,
    better: ending.better || null,
    needs_adult_help: false,
  };
}
