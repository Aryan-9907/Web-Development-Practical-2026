// Practical 3 - Show or hide the skills line on the student card
const toggle = document.getElementById("toggle");
const skills = document.getElementById("skills");

toggle.addEventListener("click", function () {
    skills.hidden = !skills.hidden;
    toggle.textContent = skills.hidden ? "Show skills" : "Hide skills";
    toggle.setAttribute("aria-expanded", String(!skills.hidden));
});
