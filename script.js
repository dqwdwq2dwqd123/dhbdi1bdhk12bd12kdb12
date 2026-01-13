const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popupTitle");
const popupText = document.getElementById("popupText");
const closePopupBtn = document.getElementById("closePopup");
const sparklesLayer = document.getElementById("sparkles");
const mouthwashLink = "love.html";


const items = document.querySelectorAll(".item");
const mouthwash = document.querySelector(".mouthwash");

const itemMessages = {
  Shampoo: {
    title: "WRONG ITEM ",
    text: "TRY AGAIN BABYCAKESSS"
  },
  Soap: {
   title: "WRONG ITEM ",
    text: "TRY AGAIN BABYCAKESSS"
  },
  Conditioner: {
    title: "WRONG ITEM ",
    text: "TRY AGAIN BABYCAKESSS"
  },
  Mouthwash: {
    title: "YOU COOKKEDD ",
    text: "THIS MOUTHWASH IS GONNA GET RID OF THAT AFTERTASTE DARLING"
  }
};

function showPopup(title, text) {
  popupTitle.textContent = title;
  popupText.textContent = text;
  popup.classList.add("show");
  popup.setAttribute("aria-hidden", "false");
}

function hidePopup() {
  popup.classList.remove("show");
  popup.setAttribute("aria-hidden", "true");
}

closePopupBtn.addEventListener("click", hidePopup);
popup.addEventListener("click", (e) => {
  if (e.target === popup) hidePopup();
});

function burstSparkles(x, y, amount = 18) {
  for (let i = 0; i < amount; i++) {
    const s = document.createElement("div");
    s.className = "sparkle";

    const angle = Math.random() * Math.PI * 2;
    const dist = 40 + Math.random() * 90;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;

    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.setProperty("--dx", `${dx}px`);
    s.style.setProperty("--dy", `${dy}px`);

    sparklesLayer.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  }
}

items.forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.item;
    const msg = itemMessages[name];

    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    if (btn.classList.contains("mouthwash")) {
      mouthwash.classList.remove("star");
      void mouthwash.offsetWidth;
      mouthwash.classList.add("star");
      burstSparkles(x, y, 30);

      showPopup(msg.title, msg.text);

      setTimeout(() => {
        window.location.href = mouthwashLink;
      }, 1400);

      return;
    } else {
      burstSparkles(x, y, 15);
    }

    showPopup(msg.title, msg.text);
  });
});
