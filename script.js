function addTask() {
  let subject = document.getElementById("subject").value;
  let topic = document.getElementById("topic").value;
  
  if(subject === "" || topic === ""){
    alert("Please enter both Subject and Topic");
    return;
  }

  // Create new task card
  let taskContainer = document.getElementById("taskContainer");
  let newCard = document.createElement("div");
  newCard.className = "task-card";
  newCard.innerHTML = `<h3>${subject}</h3><p>Topic: ${topic}</p><p>Deadline: Custom</p>`;
  taskContainer.appendChild(newCard);

  // Update progress bar
  let bar = document.getElementById("progressBar");
  bar.value = Math.min(100, bar.value + 10);
  document.getElementById("progressText").innerText = bar.value + "% Completed";

  // Reset inputs
  document.getElementById("subject").value = "";
  document.getElementById("topic").value = "";
}

