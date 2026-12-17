// Điều hướng giữa các màn. Mỗi màn là một hàm trong Screens, được khai báo ở các file screens-*.js
//
// Thứ tự một lượt chơi:
//   intro -> setup (-> troll nếu chọn lương 5 triệu) -> month0
//   mỗi tháng: payslip -> walk -> scene -> event -> bill -> summary
//   hết 12 tháng: yearEnd

const Screens = {};

function goTo(screen) {
  state.screen = screen;
  syncWorldWithScreen(screen);   // đặt thế giới 3D trước, để HUD và popup đọc đúng trạng thái (ví dụ đang xem trước nhân vật)
  Screens[screen]();
}

function startNewGame() {
  shownStats = null;
  shownWallet = null;
  state = createState();
  rebuildHero();
  goTo("setup");
}
