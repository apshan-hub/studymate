/* =====================================
   LOADING SCREEN
===================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader =
            document.getElementById("loader");

        if (loader) {
            loader.classList.add("hide");
        }

    }, 1800);

});


/* =====================================
   PAGE NAVIGATION
===================================== */

function showPage(pageId, button) {

    const current =
        document.querySelector(".active-page");

    if (current) {

        current.style.animation =
            "none";

        void current.offsetWidth;

        current.style.animation =
            "";
    }


    document.querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove(
                "active-page"
            );

        });


    const page =
        document.getElementById(pageId);

    if (page) {

        page.classList.add(
            "active-page"
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    document.querySelectorAll(".nav-link")
        .forEach(link => {

            link.classList.remove(
                "active"
            );

        });


    if (button) {

        button.classList.add(
            "active"
        );
    }


    const navButtons =
        document.querySelectorAll(".nav-link");

    navButtons.forEach(link => {

        const text =
            link.textContent
                .trim()
                .toLowerCase();

        if (
            pageId === "dashboard" &&
            text === "home"
        ) {
            link.classList.add("active");
        }

        if (
            pageId === "ai-chat" &&
            text === "ai tutor"
        ) {
            link.classList.add("active");
        }

        if (
            pageId === "planner" &&
            text === "planner"
        ) {
            link.classList.add("active");
        }

        if (
            pageId === "notes" &&
            text === "notes"
        ) {
            link.classList.add("active");
        }

        if (
            pageId === "quiz" &&
            text === "quiz"
        ) {
            link.classList.add("active");
        }

    });

}


/* =====================================
   DARK MODE
===================================== */

function toggleDarkMode() {

    /*
       StudyMate is already dark by default.
       This button can be used later for a light theme.
    */

    showToast(
        "StudyMate AI is using Dark Mode 🌙"
    );
}


/* =====================================
   LOGIN
===================================== */

function goLogin() {

    window.location.href =
        "login.html";
}


/* =====================================
   AI CHAT
===================================== */

const API_URL =
    "http://localhost:3000/api/chat";


async function sendMessage() {

    const input =
        document.getElementById(
            "userMessage"
        );

    const chat =
        document.getElementById(
            "chatMessages"
        );

    const button =
        document.getElementById(
            "sendButton"
        );


    if (!input || !chat) {
        return;
    }


    const message =
        input.value.trim();


    if (!message) {
        return;
    }


    /* USER MESSAGE */

    const userMessage =
        document.createElement("div");

    userMessage.className =
        "message user-message";

    userMessage.innerHTML = `

        <div class="message-content">

            <p>
                ${escapeHTML(message)}
            </p>

        </div>

    `;

    chat.appendChild(
        userMessage
    );


    input.value = "";

    button.disabled = true;

    button.textContent =
        "Thinking...";


    scrollChat();


    /* AI LOADING */

    const loading =
        document.createElement("div");

    loading.className =
        "message ai-message";

    loading.innerHTML = `

        <div class="message-icon">
            ✦
        </div>

        <div class="message-content">

            <strong>
                StudyMate AI
            </strong>

            <p>
                Thinking... 🤔
            </p>

        </div>

    `;

    chat.appendChild(
        loading
    );


    scrollChat();


    try {

        const response =
            await fetch(
                API_URL,
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body:
                        JSON.stringify({
                            message:
                                message
                        })

                }
            );


        const data =
            await response.json();


        loading.remove();


        if (!response.ok) {

            throw new Error(
                data.error ||
                "AI request failed."
            );

        }


        const aiMessage =
            document.createElement("div");

        aiMessage.className =
            "message ai-message";

        aiMessage.innerHTML = `

            <div class="message-icon">
                ✦
            </div>

            <div class="message-content">

                <strong>
                    StudyMate AI
                </strong>

                <p>
                    ${formatAI(
                        data.reply
                    )}
                </p>

            </div>

        `;


        chat.appendChild(
            aiMessage
        );


    } catch (error) {

        loading.querySelector(
            "p"
        ).textContent =
            "❌ " +
            error.message;

        showToast(
            "AI connection failed."
        );

    }


    button.disabled =
        false;

    button.textContent =
        "Send ↑";


    scrollChat();

}


/* ENTER */

function handleEnter(event) {

    if (
        event.key === "Enter"
    ) {

        sendMessage();

    }

}


/* SUGGESTION */

function useSuggestion(text) {

    const input =
        document.getElementById(
            "userMessage"
        );

    input.value =
        text;

    sendMessage();

}


/* CHAT SCROLL */

function scrollChat() {

    const chat =
        document.getElementById(
            "chatMessages"
        );

    if (chat) {

        chat.scrollTo({

            top:
                chat.scrollHeight,

            behavior:
                "smooth"

        });

    }

}


/* =====================================
   ADD TASK
===================================== */

function addTask() {

    const task =
        prompt(
            "Enter your new study task:"
        );


    if (!task) {
        return;
    }


    const list =
        document.getElementById(
            "taskList"
        );


    const newTask =
        document.createElement(
            "label"
        );


    newTask.className =
        "task";


    newTask.innerHTML = `

        <input type="checkbox">

        <span class="check"></span>

        <div>

            <strong>
                ${escapeHTML(task)}
            </strong>

            <small>
                New task · Just added
            </small>

        </div>

        <span class="status normal">
            New
        </span>

    `;


    list.appendChild(
        newTask
    );


    showToast(
        "New study task added ✓"
    );

}


/* =====================================
   ADD STUDY SESSION
===================================== */

function addSession() {

    const subject =
        prompt(
            "Which subject do you want to study?"
        );


    if (!subject) {
        return;
    }


    showToast(
        `${subject} session created 📚`
    );

}


/* =====================================
   NOTES
===================================== */

function addNote() {

    const title =
        prompt(
            "Enter your note title:"
        );


    if (!title) {
        return;
    }


    const content =
        prompt(
            "Write your note:"
        );


    if (!content) {
        return;
    }


    const notes =
        document.getElementById(
            "notesGrid"
        );


    const note =
        document.createElement(
            "div"
        );


    note.className =
        "note-card";


    note.innerHTML = `

        <span>
            NEW NOTE
        </span>

        <h3>
            ${escapeHTML(title)}
        </h3>

        <p>
            ${escapeHTML(content)}
        </p>

        <small>
            Created just now
        </small>

    `;


    notes.prepend(
        note
    );


    showToast(
        "Note created successfully ✓"
    );

}


/* =====================================
   QUIZ
===================================== */

function startQuiz(subject) {

    const result =
        document.getElementById(
            "quizResult"
        );


    result.innerHTML = `

        <div style="
            margin-top:25px;
            padding:18px;
            border-radius:12px;
            background:rgba(108,99,255,.1);
            border:1px solid rgba(108,99,255,.2);
        ">

            <strong>
                ${subject} Quiz
            </strong>

            <p style="
                color:#9298ad;
                font-size:10px;
                margin-top:8px;
            ">

                StudyMate AI can generate
                personalized ${subject}
                questions for your level.

            </p>

            <button
                class="primary-btn"
                onclick="generateQuiz('${subject}')"
            >

                Generate with AI →

            </button>

        </div>

    `;

}


function generateQuiz(subject) {

    showPage("ai-chat");


    const input =
        document.getElementById(
            "userMessage"
        );


    input.value =
        `Create a 5 question ${subject} quiz for a Class 10 student. Give me one question at a time and wait for my answer.`;


    sendMessage();

}


/* =====================================
   SECURITY
===================================== */

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        text;

    return div.innerHTML;

}


function formatAI(text) {

    return escapeHTML(text)
        .replace(
            /\*\*(.*?)\*\*/g,
            "<strong>$1</strong>"
        )
        .replace(
            /\n/g,
            "<br>"
        );

}


/* =====================================
   TOAST
===================================== */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 2500);

}/* =====================================
   SEE EXAM COUNTDOWN
===================================== */

function updateExamCountdown() {

    // Change this to your actual exam date
    const examDate = new Date("2027-03-15T00:00:00");

    const today = new Date();

    const difference =
        examDate - today;

    const days = Math.ceil(
        difference /
        (1000 * 60 * 60 * 24)
    );

    const examDays =
        document.getElementById(
            "examDays"
        );

    if (!examDays) return;

    if (days > 0) {

        examDays.textContent =
            days;

    } else {

        examDays.textContent =
            "0";

    }

}


/* Update immediately */

updateExamCountdown();


/* Update every hour */

setInterval(
    updateExamCountdown,
    1000 * 60 * 60
);
/* =====================================
   NOTES SEARCH
===================================== */

function searchNotes() {

    const search =
        document
            .getElementById("noteSearch")
            .value
            .toLowerCase();

    const notes =
        document.querySelectorAll(
            ".note-card"
        );

    notes.forEach(note => {

        const text =
            note.textContent.toLowerCase();

        if (text.includes(search)) {

            note.classList.remove("hidden");

        } else {

            note.classList.add("hidden");

        }

    });

}


/* =====================================
   NOTE FILTER
===================================== */

function filterNotes(
    subject,
    button
) {

    document
        .querySelectorAll(".note-filter")
        .forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });

    button.classList.add(
        "active"
    );


    const notes =
        document.querySelectorAll(
            ".note-card"
        );


    notes.forEach(note => {

        if (
            subject === "all" ||
            note.dataset.subject === subject
        ) {

            note.classList.remove(
                "hidden"
            );

        } else {

            note.classList.add(
                "hidden"
            );

        }

    });

}


/* =====================================
   READ NOTE
===================================== */

function readNote(button) {

    const card =
        button.closest(
            ".note-card"
        );

    const title =
        card.querySelector(
            "h3"
        ).textContent;

    const content =
        card.querySelector(
            "p"
        ).textContent;


    alert(
        title +
        "\n\n" +
        content
    );

}


/* =====================================
   DELETE NOTE
===================================== */

function deleteNote(button) {

    const card =
        button.closest(
            ".note-card"
        );


    const title =
        card.querySelector(
            "h3"
        ).textContent;


    const confirmDelete =
        confirm(
            `Delete "${title}"?`
        );


    if (confirmDelete) {

        card.style.animation =
            "pageEnter .3s reverse";

        setTimeout(() => {

            card.remove();

        }, 300);

        showToast(
            "Note deleted ✓"
        );

    }

}