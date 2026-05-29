(function () {
  "use strict";

  var STORAGE_KEY = "gym-pwa-test-sets";
  var form = document.getElementById("set-form");
  var weightInput = document.getElementById("weight");
  var repsInput = document.getElementById("reps");
  var setsList = document.getElementById("sets-list");
  var clearButton = document.getElementById("clear-btn");

  function readSets() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }

      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Failed to read sets from localStorage:", error);
      return [];
    }
  }

  function saveSets(sets) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sets));
  }

  function render(sets) {
    setsList.innerHTML = "";

    if (!sets.length) {
      var empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = "Пока нет добавленных подходов.";
      setsList.appendChild(empty);
      return;
    }

    for (var i = 0; i < sets.length; i += 1) {
      var set = sets[i];
      var item = document.createElement("li");

      var main = document.createElement("span");
      main.textContent = (i + 1) + ". " + set.weight + " кг";

      var extra = document.createElement("span");
      extra.textContent = set.reps + " повт.";

      item.appendChild(main);
      item.appendChild(extra);
      setsList.appendChild(item);
    }
  }

  function addSet(event) {
    event.preventDefault();

    var weight = Number(weightInput.value);
    var reps = Number(repsInput.value);

    if (!Number.isFinite(weight) || weight <= 0 || !Number.isInteger(reps) || reps <= 0) {
      return;
    }

    var sets = readSets();
    sets.push({
      weight: weight,
      reps: reps,
      createdAt: new Date().toISOString()
    });

    saveSets(sets);
    render(sets);

    form.reset();
    weightInput.focus();
  }

  function clearHistory() {
    localStorage.removeItem(STORAGE_KEY);
    render([]);
  }

  form.addEventListener("submit", addSet);
  clearButton.addEventListener("click", clearHistory);
  render(readSets());
})();
