# Web Development Laboratory: Practical Submission

**Made by Aryan Kumar** (ERP: RU-26-00781)

**Rungta International Skills University, Bhilai** | School of Computer Science and Engineering

| Detail | Value |
|---|---|
| Student name | Aryan Kumar |
| ERP / Roll number | RU-26-00781 |
| Course | Web Development: HTML, CSS and JavaScript |
| Course code | RU-100-01-00002-V2 |

**Live portfolio website:** _link to be added_

## Index

| Practical | Title | Technologies | Folder |
|---|---|---|---|
| 1 | [Personal Profile Webpage](#practical-1-personal-profile-webpage) | HTML | [Unit-1](Unit-1/) |
| 2 | [Event Registration Page](#practical-2-online-event-registration-page) | HTML5, CSS | [Unit-2](Unit-2/) |
| 3 | [Student Information Card](#practical-3-responsive-student-information-card) | HTML, CSS, JavaScript | [Unit-3](Unit-3/) |
| 4 | [Simple Calculator](#practical-4-interactive-simple-calculator) | HTML, CSS, JavaScript | [Unit-4](Unit-4/) |
| 5 | [Portfolio Website](#practical-5-personal-portfolio-website) | HTML, CSS, JavaScript, JSON | [Unit-5](Unit-5/) |

---

<div align="center">

## Practical 1: Personal Profile Webpage

**Aim:** To create a basic profile page using fundamental HTML.

| Requirement | How it is met |
|---|---|
| Page title and heading | `<title>` and `<h1>` |
| Description paragraph | `<p>` under About Me |
| Three qualifications | Ordered list `<ol>` |
| Text formatting | `<b>`, `<i>`, `<u>` |
| Comment and structure | HTML comments, `<!DOCTYPE>`, `head`, `body` |

</div>

<p align="center">
  <img src="Unit-1/Output_Screenshot.png" alt="Output" width="70%"><br>
  <em>Output</em>
</p>

---

<div align="center">

## Practical 2: Online Event Registration Page

**Aim:** To build a validated registration form using HTML5.

| Requirement | How it is met |
|---|---|
| Heading and description | TechFest 2027 header |
| Name, email, phone, date of birth | `text`, `email`, `tel`, `date` inputs |
| Event category | Dropdown `<select>` |
| Terms checkbox | Required checkbox |
| Submit and Reset | Two form buttons |
| Labels and validation | `<label>`, `required`, `pattern`, `minlength` |

</div>

<p align="center">
  <img src="Unit-2/Output_Screenshot.png" alt="Successful registration (sample data)" width="70%"><br>
  <em>Successful registration (sample data)</em>
</p>

---

<div align="center">

## Practical 3: Responsive Student Information Card

**Aim:** To design a responsive card using CSS.

| Requirement | How it is met |
|---|---|
| Name, photo, course | Card contents (placeholder photo) |
| Colours, fonts, borders, spacing | `style.css` |
| Box Model | `margin`, `padding`, `border` |
| Layout | Flexbox for the card, Grid for details |
| Hover effect | Card lifts with a shadow |
| Responsive | Media query at 600px |

</div>

<p align="center">
  <img src="Unit-3/Output_Screenshot.png" alt="Desktop view" title="Desktop view" width="41%">
  <img src="Unit-3/Output_Hover.png" alt="Hover effect" title="Hover effect" width="41%">
  <img src="Unit-3/Output_Mobile.png" alt="Mobile view" title="Mobile view" width="13%"><br>
  <em>Left to right: desktop view, hover effect, mobile view</em>
</p>

---

<div align="center">

## Practical 4: Interactive Simple Calculator

**Aim:** To perform arithmetic on two numbers using JavaScript.

| Requirement | How it is met |
|---|---|
| Two inputs, four buttons | Number fields and operation buttons |
| Separate functions | `add`, `subtract`, `multiply`, `divide` |
| No division by zero | `if` condition with an error message |
| Events | `addEventListener()` |
| Show result | `textContent` (DOM) |

</div>

<p align="center">
  <img src="Unit-4/Output_Screenshot.png" alt="Multiplication" title="Multiplication" width="48%">
  <img src="Unit-4/Output_Divide_By_Zero.png" alt="Division by zero handled" title="Division by zero handled" width="48%"><br>
  <em>Left to right: multiplication, division by zero handled</em>
</p>

---

<div align="center">

## Practical 5: Personal Portfolio Website

**Aim:** To design a portfolio and deploy it with GitHub Pages.

| Requirement | How it is met |
|---|---|
| HTML and CSS page | `index.html`, `css/style.css` |
| Sections | About Me, Education, Skills, Contact |
| Organised folders | `css/`, `images/` |
| JSON data | `student.json` loaded by `script.js` |
| GitHub and GitHub Pages | Repository files hosted with GitHub Pages |

</div>

<p align="center">
  <img src="Unit-5/Output_Screenshot.png" alt="Desktop view" title="Desktop view" width="71%">
  <img src="Unit-5/Output_Mobile.png" alt="Mobile view" title="Mobile view" width="24%"><br>
  <em>Left to right: desktop view, mobile view</em>
</p>


---

## Repository structure

```text
├── README.md
├── Unit-1/   index.html, screenshot
├── Unit-2/   index.html, style.css, screenshot
├── Unit-3/   index.html, style.css, script.js, photo.svg, screenshots
├── Unit-4/   index.html, style.css, script.js, screenshots
└── Unit-5/   index.html, script.js, student.json, css/, images/, screenshots
```

## Submission checklist

- [x] One practical completed from each unit (Practical 1 to 5)
- [x] Five unit folders created
- [x] HTML, CSS and JavaScript files included
- [x] Supporting files included
- [x] Execution screenshots attached
- [x] README.md completed

## How to run

Open the `index.html` file of any unit in a web browser. For Unit 5, `student.json` loads only through a web server or GitHub Pages. To test locally, run `python -m http.server` in this folder and open `http://localhost:8000/Unit-5/`.

---

<p align="center"><b>Made by Aryan Kumar</b> | ERP: RU-26-00781<br>Web Development Laboratory, Rungta International Skills University, Bhilai</p>
