function calculateScore() {
  const name = document.getElementById("studentName").value.trim();

  if (name === "") {
    alert("Студенттің аты-жөнін енгізіңіз!");
    return;
  }

  const fields = document.querySelectorAll(".score");
  let total = 0;

  for (let field of fields) {
    if (field.value === "") {
      alert("Барлық 5 критерий бойынша ұпай таңдаңыз!");
      field.focus();
      return;
    }

    total += Number(field.value);
  }

  let grade = "";
  let feedback = "";

  if (total >= 9) {
    grade = "Өте жақсы ✨";
    feedback = "Тамаша нәтиже! Студент тапсырманы жоғары деңгейде орындады.";
  } else if (total >= 7) {
    grade = "Жақсы 👍";
    feedback = "Жақсы жұмыс! Кейбір тұстарын жетілдіруге болады.";
  } else if (total >= 5) {
    grade = "Қанағаттанарлық";
    feedback = "Негізгі талаптар орындалған. Жұмысты толықтыру қажет.";
  } else {
    grade = "Қосымша жұмыс қажет";
    feedback = "Тақырыпты қайта қарап, тапсырманы жетілдіру ұсынылады.";
  }

  document.getElementById("resultName").textContent = name;
  document.getElementById("totalScore").textContent = total;
  document.getElementById("gradeText").textContent = grade;
  document.getElementById("feedbackText").textContent = feedback;

  const result = document.getElementById("result");
  result.classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("progressBar").style.width = total * 10 + "%";
  }, 100);

  result.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

function resetAssessment() {
  document.getElementById("studentName").value = "";

  document.querySelectorAll(".score").forEach((field) => {
    field.value = "";
  });

  document.getElementById("result").classList.add("hidden");
  document.getElementById("progressBar").style.width = "0%";

  document.getElementById("assessment").scrollIntoView({
    behavior: "smooth",
  });
}
