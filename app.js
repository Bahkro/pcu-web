window.RufflePlayer = window.RufflePlayer || {};
window.RufflePlayer.config = {
  autoplay: "on",
  unmuteOverlay: "visible",
  backgroundColor: "#ffffff",
  letterbox: "on",
  scale: "showAll"
};

window.addEventListener("DOMContentLoaded", () => {
  if (window.self !== window.top) {
    document.body.classList.add("in-iframe");
  }

  const container = document.getElementById("player");
  const fullscreenBtn = document.getElementById("fullscreen-btn");

  const ruffle = window.RufflePlayer.newest();
  const player = ruffle.createPlayer();
  player.style.width = "100%";
  player.style.height = "100%";

  container.innerHTML = "";
  container.appendChild(player);

  player.load({
    url: "assets/PCU.swf",
    backgroundColor: "#ffffff",
    letterbox: "on",
    scale: "showAll"
  }).catch((err) => {
    console.error("Erreur lors du chargement de PCU.swf :", err);
  });

  if (fullscreenBtn) {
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
  }
});
