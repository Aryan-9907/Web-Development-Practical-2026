// Practical 5 - Load portfolio details from student.json
// fetch() works on GitHub Pages or a local server. If the file is opened by
// double-click, the browser blocks it and the text in index.html stays visible.
fetch("student.json")
    .then(response => {
        if (!response.ok) throw new Error("student.json not found");
        return response.json();
    })
    .then(student => {
        document.getElementById("name").textContent = student.name;
        document.getElementById("tagline").textContent = student.tagline;

        const email = document.getElementById("email");
        email.textContent = student.email;
        email.href = "mailto:" + student.email;

        const github = document.getElementById("github");
        github.textContent = "github.com/" + student.github;
        github.href = "https://github.com/" + student.github;

        // Rebuild the skills list
        const list = document.getElementById("skillList");
        list.textContent = "";
        student.skills.forEach(skill => {
            const item = document.createElement("li");
            item.textContent = skill;
            list.appendChild(item);
        });
    })
    .catch(error => console.log("Using default page content:", error.message));
