# Công Cụ Giảng Dạy

Classroom tools (Vietnamese/English): live polls, team games, crossword, vocabulary, spin wheel.

Hosted MCP server `https://congcugiangday.com/mcp`, listed in the official MCP registry as `com.congcugiangday/cong-cu-giang-day`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Đồng hồ đếm ngược** (`tools.cong_cu_giang_day_dem_nguoc.get`): Mở đồng hồ đếm ngược cho lớp học (làm bài, thảo luận nhóm, giải lao). Giáo viên bấm Bắt đầu trên đồng hồ. Opens a classroom countdown timer widget.
- **Vòng quay may mắn** (`tools.cong_cu_giang_day_vong_quay_may_man.get`): Mở vòng quay may mắn tương tác: vòng quay nhiều màu, kim chỉ, tiếng tích tắc, pháo giấy khi có kết quả. Người dùng tự bấm Quay (hoặc vuốt vòng), mỗi lượt chọn 1 đến 5 ô, có thể bỏ ô đã trúng. Dùng cho: vòng quay may mắn, quay thưởng, rút thăm trúng thưởng, bốc thăm phần thưởng, câu hỏi, chủ đề, thứ tự tổ, hoặc quay tên học sinh. Không truyền danh_sach thì dùng mẫu phần thưởng cho lớp. Opens an interactive spin wheel (prize wheel, random draw, wheel of names, random picker) with sound and confetti; the user spins it. Items can be names, prizes, questions or topics.
- **Thiệp chúc mừng** (`tools.cong_cu_giang_day_thiep_chuc_mung.get`): Dùng khi giáo viên muốn tạo, mở hoặc chiếu thiệp chúc mừng cho học sinh, thầy cô hoặc cả lớp. Hiện thiệp có tên, lời chúc, pháo giấy và nhạc YouTube, kèm link thiệp để gửi qua Zalo. Dịp: sinh-nhat (Sinh nhật), 20-11 (Ngày Nhà giáo 20/11), 8-3 (Quốc tế Phụ nữ 8/3), tet (Năm mới, Tết), khen-thuong (Khen thưởng, thành tích), chao-mung (Chào mừng bạn mới). Thiệp sinh nhật mặc định phát "Khúc hát mừng sinh nhật" của Phan Đinh Tùng. Opens a classroom greeting card (birthday, Teachers' Day, Women's Day, New Year, awards, welcome) with an optional YouTube song.
- **Vương Quốc Lớp Học** (`tools.cong_cu_giang_day_mo_vuong_quoc_lop_hoc.get`): Trả về đường dẫn tới Vương Quốc Lớp Học: app quản lý lớp, cộng điểm, thăng cấp và đổi quà cho học sinh. App lưu dữ liệu trên trình duyệt của giáo viên nên phải mở trên web, không chạy trong khung chat. Returns the link to the classroom management game.
