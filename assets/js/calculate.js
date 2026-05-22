 document
        .getElementById("calculateBtn")
        .addEventListener("click", function () {
          const playerSelect = document.getElementById("playerType");
          const uniformCheck = document.getElementById("uniformRequired");
          const resultDisplay = document.getElementById("feeResult");

          if (playerSelect.value === "") {
            alert("Please select a player category first.");
            return;
          }

          let total = parseInt(playerSelect.value);
          if (uniformCheck.checked) {
            total += 55;
          }

          resultDisplay.innerText = "Estimated Total: $" + total;
          resultDisplay.style.display = "block";
        });