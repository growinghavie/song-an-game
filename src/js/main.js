// Điểm khởi động game

state = createState();
bindInsurancePanel();
$("#hud-wallet-icon").innerHTML = icon("wallet", 20);
$("#hud-insurance-icon").innerHTML = icon("shield-plus", 16);
$("#view-toggle").innerHTML = icon("eye", 22);
$("#story-toggle").onclick = () => setStoryCollapsed(!$("#story").classList.contains("collapsed"));
// nút đóng lời nhắn chị An (khung chị An được vẽ lại ở mỗi màn nên dùng event delegation)
document.addEventListener("click", (e) => {
  const close = e.target.closest(".assistant-close");
  if (close) close.closest(".assistant").remove();
});
// chạm bất kỳ đâu trong lúc nhân vật diễn = tua nhanh
$("#cutscene-skip").onclick = skipCutscene;
initWorld();
goTo("intro");
