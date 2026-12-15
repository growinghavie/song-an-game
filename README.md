# Một năm đi làm — game Song An

Game nhập vai 3D (three.js r128) mô phỏng 12 tháng đi làm của nhân viên Marketing, demo cho bảo hiểm sức khỏe Song An

## Chạy thử

- Bản build: mở `index.html` ở thư mục gốc (một file duy nhất, có thể gửi đi hoặc publish)
- Bản dev: mở `src/index.html` trực tiếp trong trình duyệt, sửa file nào thấy ngay file đó

## Build

```bash
python3 build.py
```

- Sinh `src/js/data/game-data.js` từ `data/song-an-game-data.json`
- Gộp toàn bộ CSS và JS trong `src/` vào `index.html`

## Cấu trúc

```
data/song-an-game-data.json   Nội dung game: 12 tháng, xui rủi, danh hiệu, lời thoại, mini game
src/index.html                Khung trang + thứ tự nạp script
src/css/                      base (biến màu), layout (HUD, bảng truyện), components (thẻ, nút, bảng)
src/js/core/                  utils, config (mọi hằng số luật chơi), state (trạng thái + lưu localStorage)
src/js/game/                  Logic thuần, không đụng DOM
  content.js                  Lấy dữ liệu tháng, cá nhân hóa câu chữ
  insurance.js                Biểu phí, thời gian chờ, tính hóa đơn BHYT + Song An + Toàn Diện
  month.js                    Vòng đời một tháng: lương → biến cố → hóa đơn → tổng kết → nợ
src/js/world/                 Thế giới 3D
  zones.js                    Tọa độ các zone, phòng bệnh viện, tháng nào đi đâu
  textures.js, kit.js         Texture pixel và bộ dựng hình (box, wall, room, npc…)
  person.js                   Nhân vật + animation đi bộ
  buildings/*.js              Từng khu: street, home, office, hospital, mall, countryside
  ambient.js                  Xe máy, mây, chó, trâu, mưa, vòng quay
  controls.js, engine.js      Phím/chuột, vòng lặp render, va chạm, camera
  sync.js                     Nối màn hình game với thế giới (dịch chuyển, mục tiêu, thời tiết)
src/js/ui/                    Giao diện
  dom.js                      HUD, toast, hiệu ứng
  insurance-panel.js          Bảng mua bảo hiểm
  navigation.js               goTo(screen) + Screens
  screens-*.js                Các màn: setup, tháng, cuối năm + quiz
src/js/main.js                Khởi động
```

## Muốn sửa gì thì vào đâu

- Đổi số tiền, phí, tỉ lệ chi trả → `src/js/core/config.js`
- Đổi câu chuyện, biến cố, lời thoại → `data/song-an-game-data.json` rồi chạy `python3 build.py`
- Thêm màn hình → thêm `Screens.tenMan = () => {...}` trong `src/js/ui/screens-*.js`
- Thêm tòa nhà → tạo `src/js/world/buildings/ten.js` với `function buildTen(kit)`, gọi trong `initWorld()` và thêm thẻ script vào `src/index.html`

## Thư viện giao diện (miễn phí)

- [Lucide](https://lucide.dev) (ISC): bộ icon. Chỉ lấy những icon game dùng, lưu ở `src/js/ui/icons.js`. Muốn thêm icon: thêm tên vào `tools/make-icons.js`, chạy `npm i lucide@0.469.0 && node tools/make-icons.js`
- [canvas-confetti](https://github.com/catdad/canvas-confetti) (ISC): pháo giấy khi Song An trả tiền và ở màn tổng kết năm, lưu ở `src/js/vendor/confetti.js`
- Phần trang trí (màu theo màn, kính mờ, bóng đổ, nút có mũi tên) nằm riêng ở `src/css/theme.css`

Cả hai thư viện được gộp sẵn vào `index.html`, không cần mạng để tải.
