# Web Development Laboratory: Practical Submission

**Rungta International Skills University, Bhilai** | School of Computer Science and Engineering

| Detail | Value |
|---|---|
| Student name | Your Name |
| Roll number | YourRollNumber |
| Course | Web Development: HTML, CSS and JavaScript |
| Course code | RU-100-01-00002-V2 |

## Index

| Unit | Practical | Technologies | Folder |
|---|---|---|---|
| 1 | [Personal Profile Webpage](#unit-1-personal-profile-webpage) | HTML | [Unit-1](Unit-1/) |
| 2 | [Event Registration Page](#unit-2-online-event-registration-page) | HTML5, CSS | [Unit-2](Unit-2/) |
| 3 | [Student Information Card](#unit-3-responsive-student-information-card) | HTML, CSS, JavaScript | [Unit-3](Unit-3/) |
| 4 | [Simple Calculator](#unit-4-interactive-simple-calculator) | HTML, CSS, JavaScript | [Unit-4](Unit-4/) |
| 5 | [Portfolio Website](#unit-5-personal-portfolio-website) | HTML, CSS, JavaScript, JSON | [Unit-5](Unit-5/) |

---

## Unit 1: Personal Profile Webpage

**Aim:** To create a basic profile page using fundamental HTML.

| Requirement | How it is met |
|---|---|
| Page title and heading | `<title>` and `<h1>` |
| Description paragraph | `<p>` under About Me |
| Three qualifications | Ordered list `<ol>` |
| Text formatting | `<b>`, `<i>`, `<u>` |
| Comment and structure | HTML comments, `<!DOCTYPE>`, `head`, `body` |

**Output**

![Unit 1: Output](Unit-1/Output_Screenshot.png)

---

## Unit 2: Online Event Registration Page

**Aim:** To build a validated registration form using HTML5.

| Requirement | How it is met |
|---|---|
| Heading and description | TechFest 2027 header |
| Name, email, phone, date of birth | `text`, `email`, `tel`, `date` inputs |
| Event category | Dropdown `<select>` |
| Terms checkbox | Required checkbox |
| Submit and Reset | Two form buttons |
| Labels and validation | `<label>`, `required`, `pattern`, `minlength` |

**Successful registration (sample data)**

![Unit 2: Successful registration (sample data)](Unit-2/Output_Screenshot.png)

---

## Unit 3: Responsive Student Information Card

**Aim:** To design a responsive card using CSS.

| Requirement | How it is met |
|---|---|
| Name, photo, course | Card contents (placeholder photo) |
| Colours, fonts, borders, spacing | `style.css` |
| Box Model | `margin`, `padding`, `border` |
| Layout | Flexbox for the card, Grid for details |
| Hover effect | Card lifts with a shadow |
| Responsive | Media query at 600px |

**Desktop view**

![Unit 3: Desktop view](Unit-3/Output_Screenshot.png)

**Hover effect**

![Unit 3: Hover effect](Unit-3/Output_Hover.png)

**Mobile view**

![Unit 3: Mobile view](Unit-3/Output_Mobile.png)

---

## Unit 4: Interactive Simple Calculator

**Aim:** To perform arithmetic on two numbers using JavaScript.

| Requirement | How it is met |
|---|---|
| Two inputs, four buttons | Number fields and operation buttons |
| Separate functions | `add`, `subtract`, `multiply`, `divide` |
| No division by zero | `if` condition with an error message |
| Events | `addEventListener()` |
| Show result | `textContent` (DOM) |

**Multiplication**

![Unit 4: Multiplication](Unit-4/Output_Screenshot.png)

**Division by zero handled**

![Unit 4: Division by zero handled](Unit-4/Output_Divide_By_Zero.png)

---

## Unit 5: Personal Portfolio Website

**Aim:** To design a portfolio and deploy it with GitHub Pages.

| Requirement | How it is met |
|---|---|
| HTML and CSS page | `index.html`, `css/style.css` |
| Sections | About Me, Education, Skills, Contact |
| Organised folders | `css/`, `images/` |
| JSON data | `student.json` loaded by `script.js` |
| GitHub and GitHub Pages | See deployment steps below |

**Desktop view**

![Unit 5: Desktop view](Unit-5/Output_Screenshot.png)

**Mobile view**

![Unit 5: Mobile view](Unit-5/Output_Mobile.png)

**Live website:** _add your GitHub Pages link here after deployment_
(format: `https://<username>.github.io/<repository>/Unit-5/`)

---

## How to run

Open the `index.html` file of any unit in a web browser. For Unit 5, the data from `student.json` loads only through a web server or GitHub Pages. To test it locally, run `python -m http.server` in this folder and open `http://localhost:8000/Unit-5/`.

## Deployment steps (GitHub Pages)

1. Create a **public** GitHub repository named with your roll number.
2. Upload the contents of this folder (`README.md` and the five `Unit-` folders) to the root of the repository.
3. Go to **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After the site is published, open the Unit 5 link on a computer and a phone and check every section.
5. Add the live link above and submit the repository link.
