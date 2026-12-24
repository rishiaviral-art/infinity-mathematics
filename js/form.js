const form = document.getElementById("interestForm");
const button = form.querySelector(".submit-button");
let iti;

document.addEventListener("DOMContentLoaded", function () {

    const phoneInput = document.querySelector("#phone");

    phoneInput.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "");
    });

    if (window.intlTelInput) {
        iti = window.intlTelInput(phoneInput, {
            initialCountry: "in",
            separateDialCode: true,
            utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.12/build/js/utils.js"
        });
    } else {
        // The widget's CDN did not load: use the plain field. Ten digits are read as an Indian number.
        const digits = () => phoneInput.value.replace(/\D/g, "");
        phoneInput.placeholder = "Mobile number (add country code if outside India)";
        iti = {
            getNumber: () => !digits() ? "" : (digits().length === 10 ? "+91" : "+") + digits(),
            isValidNumber: () => digits().length >= 8 && digits().length <= 15
        };
    }

});

let isSubmitting = false;
let isSubmitted = false;

function getFormData() {
    return {
        name: document.getElementById("name").value.trim(),
        phone: iti.getNumber(),
        email: document.getElementById("email").value.trim(),
        school: (document.getElementById("schoolSel").value === "other" ? document.getElementById("school").value.trim() : document.getElementById("schoolSel").value),
        board: document.getElementById("board").value,
        year: (document.getElementById("year").value === "other" ? document.getElementById("yearOther").value.trim() : document.getElementById("year").value),
        term: document.getElementById("term").value,
        note: document.getElementById("note").value.trim().replace(/\s+/g, " ")
    };
}

function showMessage(text, type="success") {

    let msg = document.getElementById("formMessage");

    if(!msg){
        msg = document.createElement("div");
        msg.id = "formMessage";
        button.parentNode.insertBefore(msg, button);
    }

    msg.textContent = text;

    msg.style.padding = "12px";
    msg.style.marginBottom = "16px";
    msg.style.borderRadius = "6px";
    msg.style.fontSize = "14px";

    if(type === "success"){
        msg.style.background = "#e8f5e9";
        msg.style.color = "#2e7d32";
    } else {
        msg.style.background = "#fdecea";
        msg.style.color = "#b71c1c";
    }
}

function setButtonLoading(){
    button.disabled = true;
    button.innerHTML = `<span class="spinner"></span> Sending...`;
}

function setButtonSuccess(){
    button.innerHTML = "✓ On the waitlist";
    button.disabled = true;
}

function resetButton(){
    button.innerHTML = "Join the waitlist";
    button.disabled = false;
}

form.addEventListener("input", () => {

    if(isSubmitted){
        isSubmitted = false;
        resetButton();

        const msg = document.getElementById("formMessage");
        if(msg) msg.remove();
    }

});

form.addEventListener("submit", async function(e){

    e.preventDefault();

    if(isSubmitting) return;

    const data = getFormData();

    if(!data.name || !data.phone || !data.school || !data.board || !data.year || !data.term){
        showMessage("Please fill all required fields.", "error");
        return;
    }

    if(!iti.isValidNumber()){
        showMessage("Please enter a valid phone number.", "error");
        return;
    }

    isSubmitting = true;
    setButtonLoading();

    try {

        // The sign-up sheet has no academic-year column yet, so the year
        // also rides in the "Year group" column, e.g. "11 (2027-2028)".
        // The optional note has no column either, so it rides there too.
        const yearCell = data.year + " (" + data.term + ")" + (data.note ? " · Note: " + data.note : "");
        const payload = Object.assign({}, data, { year: yearCell });
        delete payload.note;

        const res = await fetch(
            "https://script.google.com/macros/s/AKfycbyNBuBRcmQiWkbkmMmFJHz44MPk5JpwadJj7SPNqJfW_hCORbduAzzAbpd-WqF6lle3tw/exec",
            {
                method: "POST",
                body: JSON.stringify(payload)
            }
        );

        if(!res.ok) throw new Error();

        showMessage("Thank you. Your child is on the waitlist, and I'll be in touch when a place opens.");
        setButtonSuccess();

        isSubmitted = true;
        form.reset(); document.getElementById("school").style.display = "none"; document.getElementById("yearOther").style.display = "none"; closeNote();

    } catch(err){

        showMessage("Submission failed. Please try again.", "error");
        resetButton();

    } finally {
        isSubmitting = false;
    }

});



// Hide the floating mail button while the waitlist section is on screen,
// so it never sits over the form (the email is shown in the panel there).
(function(){
    const mailBtn = document.querySelector(".mail-btn");
    const contact = document.getElementById("contact");
    if(!mailBtn || !contact || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function(entries){
        mailBtn.classList.toggle("away", entries[0].isIntersecting);
    }, { threshold: 0 }).observe(contact);
})();

// Mail links: on a computer with a mouse, a plain mailto link does nothing
// unless a mail app is set up, so open a Gmail compose window addressed to
// Infinity instead. Phones keep mailto, which opens their own mail app.
(function(){
    const ADDR = "infinityymathematics@gmail.com";
    if(!window.matchMedia || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(ADDR);
    document.querySelectorAll('a[href^="mailto:' + ADDR + '"]').forEach(function(a){
        a.href = gmail;
        a.target = "_blank";
        a.rel = "noopener";
    });
})();

// School dropdown: "Other" reveals a text box
(function(){
    const sel = document.getElementById("schoolSel"), box = document.getElementById("school");
    if(!sel || !box) return;
    sel.addEventListener("change", function(){
        const other = sel.value === "other";
        box.style.display = other ? "block" : "none";
        if(other) box.focus(); else box.value = "";
    });
})();

// Year dropdown: "Others" reveals a text box (for students below Year 9)
(function(){
    const sel = document.getElementById("year"), box = document.getElementById("yearOther");
    if(!sel || !box) return;
    sel.addEventListener("change", function(){
        const other = sel.value === "other";
        box.style.display = other ? "block" : "none";
        if(other) box.focus(); else box.value = "";
    });
})();

// Optional note: a small "+ Add a note" link that opens a one-line box which grows as they type
const noteBtn = document.querySelector(".note-toggle"), noteBox = document.getElementById("note");
function fitNote(){ noteBox.style.height = "auto"; noteBox.style.height = noteBox.scrollHeight + 2 + "px"; }
function closeNote(){ if(!noteBtn || !noteBox) return; noteBox.hidden = true; noteBox.style.height = ""; noteBtn.setAttribute("aria-expanded", "false"); }
if(noteBtn && noteBox){
    noteBtn.addEventListener("click", function(){
        noteBox.hidden = false;
        noteBtn.setAttribute("aria-expanded", "true");
        fitNote();
        noteBox.focus();
    });
    noteBox.addEventListener("input", fitNote);
}
