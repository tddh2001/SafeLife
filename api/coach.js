// POST /api/coach: kiểm tra dữ liệu vào, lọc an toàn, gọi src/services/openai.js,
// kiểm tra JSON rồi trả về cho trình duyệt.
// Chưa làm: hiện chỉ báo 501 để phía trình duyệt dùng lời soạn sẵn.
export default function handler(req, res) {
  res.status(501).json({ error: 'not_implemented' });
}
