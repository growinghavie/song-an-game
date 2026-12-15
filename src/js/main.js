// Điểm khởi động game

state = createState();
bindInsurancePanel();
$("#story-toggle").onclick = () => setStoryCollapsed(!$("#story").classList.contains("collapsed"));
initWorld();
goTo("intro");
