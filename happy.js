<script>
window.onload = function () {

  const container = document.querySelector(".confetti-container");

  function createConfetti() {
    const conf = document.createElement("div");
    conf.className = "confetti";

    conf.style.left = Math.random() * 100 + "vw";
    conf.style.animationDuration = (3 + Math.random() * 3) + "s";

    const colors = ["#ffffff", "#ff69b4", "#ffc0cb", "#ff1493"];
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    conf.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";

    container.appendChild(conf);

    setTimeout(() => {
      conf.remove();
    }, 6000);
  }

  setInterval(createConfetti, 100);
};
</script>