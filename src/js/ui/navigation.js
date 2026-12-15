// Điều hướng giữa các màn. Mỗi màn là một hàm trong Screens, được khai báo ở các file screens-*.js
//
// Thứ tự một lượt chơi:
//   intro -> setup (-> troll nếu chọn lương 5 triệu) -> month0
//   mỗi tháng: payslip -> walk -> scene -> event -> bill -> summary
//   hết 12 tháng: yearEnd (-> quiz)

const Screens = {};

function goTo(screen) {
  state.screen = screen;
  Screens[screen]();
  syncWorldWithScreen(screen);
}

function startNewGame() {
  shownStats = null;
  state = createState();
  rebuildHero();
  goTo("setup");
}
