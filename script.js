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

    const score = Number(field.value);

    if (score < 0 || score > 20) {
      alert("Әр критерий бойынша 0–20 аралығында ұпай таңдаңыз!");
      field.focus();
      return;
    }

    total += score;
  }

  let grade = "";
  let feedback = "";

  if (total >= 95) {
    grade = "Өте жақсы (A) ✨";
    feedback =
      "Тамаша нәтиже! Студент тапсырманы өте жоғары деңгейде орындады.";
  } else if (total >= 90) {
    grade = "Өте жақсы (A−) ✨";
    feedback = "Өте жақсы! Жұмыс барлық талапқа сай орындалған.";
  } else if (total >= 85) {
    grade = "Жақсы (B+)";
    feedback = "Жақсы нәтиже! Студент тақырыпты жақсы меңгерген.";
  } else if (total >= 80) {
    grade = "Жақсы (B)";
    feedback = "Жақсы жұмыс! Кейбір тұстарын жетілдіруге болады.";
  } else if (total >= 75) {
    grade = "Жақсы (B−)";
    feedback = "Жұмыс жақсы орындалған, бірақ әлі де толықтыру қажет.";
  } else if (total >= 70) {
    grade = "Жақсы (C+)";
    feedback = "Негізгі талаптар орындалған. Жұмысты жақсарту ұсынылады.";
  } else if (total >= 65) {
    grade = "Қанағаттанарлық (C)";
    feedback = "Тақырыптың негізгі бөлігі меңгерілген.";
  } else if (total >= 60) {
    grade = "Қанағаттанарлық (C−)";
    feedback = "Нәтиже қанағаттанарлық. Кейбір бөлімдерді толықтыру қажет.";
  } else if (total >= 55) {
    grade = "Қанағаттанарлық (D+)";
    feedback = "Тақырыпты қайталап, жұмысты жетілдіру ұсынылады.";
  } else if (total >= 50) {
    grade = "Қанағаттанарлық (D)";
    feedback = "Минималды талаптар орындалған. Қосымша дайындық қажет.";
  } else {
    grade = "Қанағаттанарлықсыз (F)";
    feedback = "Тапсырма талапқа сай орындалмаған. Жұмысты қайта қарау қажет.";
  }

  document.getElementById("resultName").textContent = name;
  document.getElementById("totalScore").textContent = total;
  document.getElementById("gradeText").textContent = grade;
  document.getElementById("feedbackText").textContent = feedback;

  const result = document.getElementById("result");
  result.classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("progressBar").style.width = total + "%";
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
