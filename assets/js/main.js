/**
 * Template Name: iPortfolio
 * Updated: Mar 10 2023 with Bootstrap v5.2.3
 * Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
 * Author: BootstrapMade.com
 * License: https://bootstrapmade.com/license/
 */
(function () {
  "use strict";

  /**
   * Mobile nav toggle
   * (The rest of the iPortfolio template code was removed: the page has no
   * portfolio, sliders, counters or typed text, so their libraries are not loaded.)
   */
  const toggle = document.querySelector(".mobile-nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("mobile-nav-active");
      this.classList.toggle("bi-list");
      this.classList.toggle("bi-x");
    });
  }
})();
// Funkce pro rozbalení a skrytí roletky
function toggleAchievement() {
  var achievementContent = document.querySelector(".achievement-content");
  if (achievementContent.style.display === "none") {
    achievementContent.style.display = "block";
  } else {
    achievementContent.style.display = "none";
  }
}
function toggleAchievement1() {
  var achievementContent1 = document.querySelector(".achievement-content1");
  if (achievementContent1.style.display === "none") {
    achievementContent1.style.display = "block";
  } else {
    achievementContent1.style.display = "none";
  }
}

var image = document.getElementById("game-image");
var score = document.getElementById("score");
var titleText = document.getElementById("game-title-text");
var selectedButton = 1;
var currentScore = 0;


// Funkce pro obsluhu kliknutí na obrázek
function handleClick() {
  currentScore++;
  updateScoreDisplay();

  // Změna obrázku na základě vybraného tlačítka
  if (selectedButton === 2) {
    image.src = "photo/niki2.webp";
  } else if (selectedButton === 3) {
    image.src = "photo/michal2.png";
  } else if (selectedButton === 4) {
    image.src = "photo/mira2.webp";
  } else if (selectedButton === 5) {
    image.src = "photo/matej2.png";
  } else {
    image.src = "photo/george2.webp";
  }

  // Změna obrázku zpět po krátké prodlevě
  setTimeout(function () {
    if (selectedButton === 2) {
      image.src = "photo/niki1.webp";
    } else if (selectedButton === 3) {
      image.src = "photo/michal1.png";
    } else if (selectedButton === 4) {
      image.src = "photo/mira1.webp";
    } else if (selectedButton === 5) {
      image.src = "photo/matej1.png";
    } else {
      image.src = "photo/george1.webp";
    }
  }, 1);

  // Přehrávání zvuků na základě skóre
  var randomSoundIndex = Math.floor(Math.random() * 6) + 1;
  if (currentScore % 100 === 0) {
    var sound100 = new Audio("./sounds/100b.mp3");
    sound100.play();
  } else {
    var audio = new Audio("./sounds/" + randomSoundIndex + ".mp3");
    audio.play();
  }

  // Kontrola splněných Achievementů na základě skóre
  checkScoreAchievements(currentScore);
}

// Funkce pro kontrolu dosažených Achievementů na základě skóre
function checkScoreAchievements(currentScore) {
  var achievements = {
    1: "Šikula, dosáhl jsi své první skóre. GG",
    10: "Achievement odemčen: 10. Skóre!<br>Jen tak dál draku. 🐉",
    69: "Achievement odemčen: NAJZ! 😎",
    100: "Achievement odemčen: 100. Skóre!<br>Už jen trochu.",
    1000: "Achievement odemčen: 1000. Skóre!<br>Šikula. Jen pokračuj.",
    1707: "Achievement odemčen: LOLI time! 😏",
    6969: "Achievement odemčen: OMEGALUL!",
    80085: "Achievement odemčen: BOOBS! 🍒",
    696969: "Achievement odemčen: BRO přestaň!! 😐",
    1000000: "Achievement odemčen: NOLIFER! 💰",
  };

  if (achievements[currentScore]) {
    showAchievementPopup(achievements[currentScore], currentScore);
  }
}

// Funkce pro zobrazení popup okna s Achievementem
function showAchievementPopup(achievement, achievementId) {
  var popup = document.getElementById("achievement-popup");
  popup.innerHTML = achievement;
  popup.style.display = "block";
  popup.style.border = "1px solid white";

  var achievementElements = document.querySelectorAll(".achievement");
  achievementElements.forEach(function (element) {
    element.style.color = "#0082ff";
  });

  var achievementElement = document.getElementById(achievementId);
  if (achievementElement) {
    achievementElement.style.color = "#0082ff";
  }

  setTimeout(function () {
    popup.style.display = "none";
  }, 3000);

  // Ukládání Achievementů do localStorage
  var savedAchievements = localStorage.getItem("clicker_achievements");
  var parsedAchievements = savedAchievements
    ? JSON.parse(savedAchievements)
    : {};
  parsedAchievements[achievementId] = true;
  localStorage.setItem(
    "clicker_achievements",
    JSON.stringify(parsedAchievements)
  );
}

// Funkce pro změnu obrázku na základě vybraného tlačítka
function changeImage(buttonIndex) {
  if (buttonIndex !== selectedButton) {
    selectedButton = buttonIndex;
    if (buttonIndex === 1) {
      image.src = "photo/george1.webp";
    } else if (buttonIndex === 2) {
      image.src = "photo/niki1.webp";
    } else if (buttonIndex === 3) {
      image.src = "photo/michal1.png";
    } else if (buttonIndex === 4) {
      image.src = "photo/mira1.webp";
    } else if (buttonIndex === 5) {
      image.src = "photo/matej1.png";
    }
    updateScoreDisplay();
    // checkScoreThreshold() was never defined; calling it threw a ReferenceError on every character change
    if (typeof checkScoreThreshold === "function") {
      checkScoreThreshold(currentScore);
    }
  }
}

// Funkce pro aktualizaci zobrazení skóre
function updateScoreDisplay() {
  score.innerHTML = currentScore;
}

// Blokování kontextového menu, drag and drop
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});

document.addEventListener("dragstart", function (e) {
  e.preventDefault();
});

document.addEventListener("dragover", function (e) {
  e.preventDefault();
});

window.addEventListener("load", function () {
  // Načtení uložených dat ze localStorage při načtení stránky
  var savedData = localStorage.getItem("clicker_data");
  if (savedData) {
    var parsedData = JSON.parse(savedData);
    selectedButton = parsedData.selectedButton;
    currentScore = parsedData.currentScore;
    changeImage(selectedButton);
    updateScoreDisplay();
  } else {
    changeImage(1);
  }

  // Načtení uložených Achievementů z localStorage a zvýraznění
  var savedAchievements = localStorage.getItem("clicker_achievements");
  if (savedAchievements) {
    var parsedAchievements = JSON.parse(savedAchievements);
    for (var achievementId in parsedAchievements) {
      var achievementElement = document.getElementById(achievementId);
      if (achievementElement) {
        achievementElement.style.color = "#0082FF";
      }
    }
  }

  // Přidání posluchačů událostí na obrázek
  image.addEventListener("click", handleClick);
  image.addEventListener("mousedown", handleMouseDown);
  image.addEventListener("mouseup", handleMouseUp);
  image.addEventListener("touchstart", handleMouseDown);
  image.addEventListener("touchend", handleMouseUp);
});

// Funkce pro resetování skóre
function resetScores() {
  var confirmation = confirm("Vážně chcete vymazat skóre?");
  if (confirmation) {
    currentScore = 0;
    updateScoreDisplay();
    alert("Skóre bylo úspěšně smazáno.");

    // Vymazání Achievementů z localStorage
    localStorage.removeItem("clicker_achievements");

    // Reset barvy Achievementu s ID 1 na #FFF
    var achievement1 = document.getElementById("1");
    if (achievement1) {
      achievement1.style.color = "#FFF";
    }

    // Reset barvy Achievementu s ID 10 na #FFF
    var achievement10 = document.getElementById("10");
    if (achievement10) {
      achievement10.style.color = "#FFF";
    }
    // Reset barvy Achievementu s ID 69 na #FFF
    var achievement69 = document.getElementById("69");
    if (achievement69) {
      achievement69.style.color = "#FFF";
    }
    // Reset barvy Achievementu s ID 100 na #FFF
    var achievement100 = document.getElementById("100");
    if (achievement100) {
      achievement100.style.color = "#FFF";
    }
    // Reset barvy Achievementu s ID 1000 na #FFF
    var achievement1000 = document.getElementById("1000");
    if (achievement1000) {
      achievement1000.style.color = "#FFF";
    }
    // Reset barvy Achievementu s ID 1707 na #FFF
    var achievement1707 = document.getElementById("1707");
    if (achievement1707) {
      achievement1707.style.color = "#FFF";
    }
    // Reset barvy Achievementu s ID 6969 na #FFF
    var achievement6969 = document.getElementById("6969");
    if (achievement6969) {
      achievement6969.style.color = "#FFF";
    }
    // Reset barvy Achievementu s ID 80085 na #FFF
    var achievement80085 = document.getElementById("80085");
    if (achievement80085) {
      achievement80085.style.color = "#FFF";
    }
    // Reset barvy Achievementu s ID 696969 na #FFF
    var achievement696969 = document.getElementById("696969");
    if (achievement696969) {
      achievement696969.style.color = "#FFF";
    }
    // Reset barvy Achievementu s ID 1000000 na #FFF
    var achievement1000000 = document.getElementById("1000000");
    if (achievement1000000) {
      achievement1000000.style.color = "#FFF";
    }
  }
}

var footerButton = document.getElementById("footer-button");
footerButton.addEventListener("click", resetScores);

// Přidání posluchačů událostí klávesnice
window.addEventListener("keydown", function (event) {
  if (event.repeat) {
    return;
  }
  handleClick();
});

window.addEventListener("keyup", function (event) {
  // Reset obrázku po uvolnění klávesy
  if (selectedButton === 2) {
    image.src = "photo/niki1.webp";
  } else if (selectedButton === 3) {
    image.src = "photo/michal1.png";
  } else if (selectedButton === 4) {
    image.src = "photo/mira1.webp";
  } else if (selectedButton === 5) {
    image.src = "photo/matej1.png";
  } else {
    image.src = "photo/george1.webp";
  }
});

window.addEventListener("beforeunload", function () {
  // Ukládání dat při opuštění stránky
  var data = {
    selectedButton: selectedButton,
    currentScore: currentScore,
  };
  var serializedData = JSON.stringify(data);
  localStorage.setItem("clicker_data", serializedData);
});

var holdTimeout;

function handleMouseDown() {
  // Změna obrázku při stisknutí tlačítka myši
  if (selectedButton === 2) {
    image.src = "photo/niki2.webp";
  } else if (selectedButton === 3) {
    image.src = "photo/michal2.png";
  } else if (selectedButton === 4) {
    image.src = "photo/mira2.webp";
  } else if (selectedButton === 5) {
    image.src = "photo/matej2.png";
  } else {
    image.src = "photo/george2.webp";
  }

  // Zpožděné volání handleClick po dlouhém stisknutí
  holdTimeout = setTimeout(function () {
    handleClick();
  }, 500);
}

function handleMouseUp() {
  clearTimeout(holdTimeout);
  // Reset obrázku po uvolnění tlačítka myši
  if (selectedButton === 2) {
    image.src = "photo/niki1.webp";
  } else if (selectedButton === 3) {
    image.src = "photo/michal1.png";
  } else if (selectedButton === 4) {
    image.src = "photo/mira1.webp";
  } else if (selectedButton === 5) {
    image.src = "photo/matej1.png";
  } else {
    image.src = "photo/george1.webp";
  }
}

window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
gtag("js", new Date());

gtag("config", "G-SPW50ZLEL1");
