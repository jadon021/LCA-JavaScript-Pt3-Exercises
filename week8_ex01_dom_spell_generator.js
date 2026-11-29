const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const spellArea = document.getElementById("spellArea");
const ingredientsList = document.getElementById("ingredientsList");

const defaultMessage = "Your spell will appear here...";
const defaultBgColor = "#f4f4f4";
let countdownTimer = null;

const spellTemplates = {
  "Dragon Scale": [
    "Braai Masterus — Instant hot coals with zero firelighters and the chops don't burn!",
    "Southeaster Shield — Blocks Cape Town wind from blowing your gazebo into the neighbour's yard!",
  ],
  "Phoenix Feather": [
    "Eskom Reversio — Summons an inverter with 100% battery right before Stage 6 hits!",
    "Gatsby Gloriosus — Turns a R20 note into a full masala steak Gatsby with extra chips!",
  ],
  "Unicorn Horn": [
    "Taxi Teleporto — Gets you from Cape Flats to Town in 5 minutes with zero traffic!",
    "Data Bundlus — Gives you 50GB of midnight data that actually works during the day!",
  ],
};

// Task 4: Generate a random color for spellArea background
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// Task 3: Pick a random ingredient from ingredientsList
function getRandomIngredient() {
  const items = ingredientsList.getElementsByTagName("li");
  const randomIndex = Math.floor(Math.random() * items.length);
  return items[randomIndex].textContent.trim();
}

function buildSpellText(ingredient) {
  const options = spellTemplates[ingredient];
  if (!options || options.length === 0) {
    return `✨ Spell cast with ${ingredient}! ✨`;
  }
  const chosenSpell = options[Math.floor(Math.random() * options.length)];
  return `✨ ${chosenSpell} (Ingredient: ${ingredient}) ✨`;
}

// Task 3, 4 & 5: Countdown from 3 to 1, then display spell and random color
generateButton.addEventListener("click", () => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
  }

  let count = 3;
  spellArea.textContent = count;

  countdownTimer = setInterval(() => {
    count--;

    if (count > 0) {
      spellArea.textContent = count;
    } else {
      clearInterval(countdownTimer);
      countdownTimer = null;

      const selectedIngredient = getRandomIngredient();
      spellArea.textContent = buildSpellText(selectedIngredient);
      spellArea.style.backgroundColor = getRandomColor();
    }
  }, 1000);
});

// Task 6: Reset spellArea back to default state
resetButton.addEventListener("click", () => {
  if (countdownTimer) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }

  spellArea.textContent = defaultMessage;
  spellArea.style.backgroundColor = defaultBgColor;
});
