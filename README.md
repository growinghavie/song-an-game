# Một năm đi làm – game demo Bảo hiểm sức khỏe Song An

Game nhập vai 3D đồ họa retro cho môn Brand Management (UEH): người chơi là nhân viên Marketing, sống qua 12 tháng biến cố và tự thấy giá trị của BHYT và Song An qua từng hóa đơn viện phí.

## Chạy thử

- Mở thẳng file `index.html` bằng Chrome hoặc Edge (cần internet để tải three.js và font)
- Hoặc chạy server tĩnh: `python3 -m http.server 8000` rồi mở http://localhost:8000

## Cấu trúc

| File | Vai trò |
|---|---|
| `index.html` | Bản đã build, chạy được ngay |
| `src/game.tpl.html` | Mã nguồn: giao diện, luật chơi, thế giới 3D (three.js r128) |
| `data/song-an-game-data.json` | Nội dung: 12 tháng biến cố, hóa đơn, kho xui rủi, danh hiệu, lời thoại chị An, mini game |
| `build.py` | Gắn dữ liệu vào template, xuất `index.html` |

## Sửa nội dung

1. Sửa câu chữ, số tiền, biến cố trong `data/song-an-game-data.json`
2. Sửa giao diện hoặc thế giới 3D trong `src/game.tpl.html`
3. Chạy `python3 build.py` để tạo lại `index.html`

## Điều khiển (máy tính)

- W A S D: đi · Kéo chuột: nhìn · ← →: xoay · Shift: chạy · V: đổi góc nhìn thứ nhất / thứ ba
- Điện thoại: chạm giữ để đi thẳng, kéo để quay

## Thành phố

- Nhà: bếp, phòng ngủ
- Công ty: văn phòng, bàn làm việc, đồng nghiệp, phòng họp
- Mall giải trí: vòng đu quay
- Quê: nhà mái ngói, sân gạch, chum vại, ba má
- Bệnh viện: phòng khám, X-quang, phẫu thuật

## Số liệu

- Quyền lợi và biểu phí Song An theo brochure Bảo hiểm sức khỏe Song An và Quy tắc 99/2026/QĐ-TCGIns
- BHYT đồng chi trả: mức hưởng 80%, trẻ dưới 6 tuổi 100%, trái tuyến trung ương 40% mức hưởng
- Số liệu viện phí trong game là minh họa, phục vụ học tập
