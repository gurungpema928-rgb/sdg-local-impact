
# AI Usage Log – Green Lamjung

## 1. Introduction

I used ChatGPT as a learning assistant while developing my Green Lamjung website for the Web Technology assignment.

I spent approximately 8 hours learning and working on this project.

My goal was not only to complete the assignment but also to understand how the website works. I tried my best to learn how to build the website, how the code works, and why each part is needed. Although I have learned many new things, I still feel confused about some concepts and need more practice. I hope to continue learning new things, improve my programming skills, and gain more knowledge with the help of ChatGPT in the future.

## 2. Important AI Prompts and Their Uses

### Prompt 1
"Help me understand the assignment PDF and plan my website."

**How I used it:** I used ChatGPT to understand the teacher's requirements and plan a local waste management website based on SDG 11.

### Prompt 2
"Explain HTML elements such as header, nav, main, section, article and footer."

**How I used it:** I learned the purpose of semantic HTML elements and how they organize a webpage.

### Prompt 3
"Explain CSS properties such as margin, padding, Flexbox and Grid with practical examples."

**How I used it:** I practised CSS concepts and learned how to arrange and style website elements.

### Prompt 4
"Explain how JavaScript fetch() loads data from data.json."

**How I used it:** I learned how JSON data can be loaded and displayed dynamically on a webpage.

### Prompt 5
"Help me understand JavaScript search, filtering, sorting, favourites and form validation."

**How I used it:** I used AI assistance to develop these features and understand concepts such as arrays, functions, events and localStorage.

## 3. My Own Contributions

- Selected the Green Lamjung project idea.
- Collected information about 15 local toles by asking my parents and friends living in different wards.
- Provided the actual collection days, frequencies, waste types and monthly fees.
- Created and organized the project files in VS Code.
- Practised HTML, CSS and JavaScript concepts with practical examples.
- Tested website features and asked questions when I did not understand something.
- Worked on understanding the code instead of simply copying it.

## 4. Where AI Was Unhelpful

Initially, ChatGPT provided many small code changes and instructions to find specific lines and insert new code. This became confusing and difficult to follow.

I decided to restart the project in a clean folder and use complete code files to make the development process easier to manage.

## 5. AI-Generated Assistance

ChatGPT helped generate and explain substantial parts of the HTML, CSS and JavaScript code.

I reviewed the code, followed the instructions, practised the concepts and tested the features. I understand that AI assistance was an important part of the development process.

## 6. Independent Work and Learning

I independently rewrote the Clear Filters feature in JavaScript. I practised writing the `addEventListener()` function and learned how to reset the search box, waste-type filter and fee sorting option. I also learned how to turn off the Show Favourites checkbox using `.checked = false`.

During the process, I made some mistakes with variable names and JavaScript syntax. I corrected these mistakes and tested the updated feature on my website. The Clear Filters button worked successfully after my corrections.

This activity helped me understand JavaScript event listeners, input values, Boolean values and how to refresh displayed results using `displayToles()`.

I also independently tested Dark Mode, Light Mode and other website features. AI helped me understand concepts and check my work, but I practised rewriting and correcting the Clear Filters code myself.

## 7. Reflection

This project helped me improve my understanding of HTML, CSS, JavaScript and JSON.

The experience taught me that using AI is more useful when I ask questions, practise examples, test the code and understand why something works.

My main goal was to learn how to build a website, not just submit a finished assignment.

## 8. Claude Code (16 December 2026)

Claude Code was used to check this project against the assignment PDF and to edit the files. The changes below were written by the AI:

- **script.js:** split the one large block into small named functions. Text typed in the form is now escaped before it goes into a card, keyboard focus stays on the favourite button, and the form moves to the first wrong field.
- **style.css:** changed from desktop first (`max-width`) to mobile first (`min-width`), and added a skip link.
- **index.html:** linked the error messages to their fields with `aria-describedby`, and added the census and waste survey figures with sources in the About section.
- **images/favicon.svg:** drew a small site icon, because Lighthouse reported a missing one.
- **README.md and NETWORK.md:** added the live link and the real URL, and marked what still has to be recorded from the live site.

Claude Code also wrote a study guide with explanations and practice changes for the viva. It is not part of this repository.

The AI noticed that Suryadarshan Height (record 14) had two collection days but said "Weekly". I confirmed it is twice a week, and the AI corrected that one value. The other records in data.json and the entries in sources.md were not changed by the AI.
