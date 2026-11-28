window.RufflePlayer = window.RufflePlayer || {};
window.RufflePlayer.config = {
  autoplay: "on",
  unmuteOverlay: "visible",
  backgroundColor: "#0e0e10",
  letterbox: "on",
  scale: "showAll"
};

window.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("player");
  const fullscreenBtn = document.getElementById("fullscreen-btn");

  const ruffle = window.RufflePlayer.newest();
  const player = ruffle.createPlayer();
  player.style.width = "100%";
  player.style.height = "100%";

  container.innerHTML = "";
  container.appendChild(player);

  player.load("assets/PCU.swf").catch((err) => {
    console.error("Erreur lors du chargement de PCU.swf :", err);
  });

  fullscreenBtn.addEventListener("click", () => {
    const wrapper = document.getElementById("stage-wrapper");
    if (!document.fullscreenElement) {
      wrapper.requestFullscreen().catch((err) => {
        console.warn("Plein écran refusé :", err);
      });
    } else {
      document.exitFullscreen();
    }
  });
});
