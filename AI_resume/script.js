function analyzeResume() {
  const resumeText = document.getElementById("resumeInput").value.toLowerCase();
  const skillsInput = document.getElementById("skillsInput").value.toLowerCase();

  const requiredSkills = skillsInput.split(",").map(skill => skill.trim());

  let matched = [];
  let score = 0;

  requiredSkills.forEach(skill => {
    if (resumeText.includes(skill)) {
      matched.push(skill);
      score++;
    }
  });

  // Score percentage
  let percentage = (score / requiredSkills.length) * 100;

  // Ranking logic
  let ranking = "";
  if (percentage > 80) ranking = "⭐ Highly Suitable";
  else if (percentage > 50) ranking = "👍 متوسط Suitable";
  else ranking = "❌ Not Suitable";

  // Display results
  document.getElementById("score").innerText = percentage.toFixed(2) + "%";
  document.getElementById("matchedSkills").innerText = matched.join(", ");
  document.getElementById("ranking").innerText = ranking;
}