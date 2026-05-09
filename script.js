// PIXEL CURSOR

const cursor = document.createElement("div");

Object.assign(cursor.style, {
    width: "10px",
    height: "10px",
    background: "white",
    position: "fixed",
    zIndex: "9999",
    pointerEvents: "none"
});

document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});


// TYPING EFFECT

let i = 0;

function typing() {
    const el = document.querySelector(".desc");
    if (!el) return;

    const text = el.getAttribute("data-text") || el.textContent.trim();

    if (!el.getAttribute("data-text")) {
        el.setAttribute("data-text", text);
        el.textContent = "";
    }

    el.innerHTML = text.substring(0, i) + "_";
    i++;

    if (i <= text.length) {
        setTimeout(typing, 40);
    } else {
        el.innerHTML = text;
    }
}

window.onload = typing;


// TITLE GLITCH

const title = document.querySelector("h1");

if (title) {
    title.addEventListener("mouseenter", () => {
        const glitchInterval = setInterval(() => {
            title.style.transform = `
                translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)
            `;
        }, 50);

        setTimeout(() => {
            clearInterval(glitchInterval);
            title.style.transform = "none";
        }, 300);
    });
}


// CLICK PIXEL FLASH

document.addEventListener("click", (e) => {
    const pixel = document.createElement("div");

    Object.assign(pixel.style, {
        position: "fixed",
        left: e.clientX + "px",
        top: e.clientY + "px",
        width: "8px",
        height: "8px",
        background: "white"
    });

    document.body.appendChild(pixel);

    setTimeout(() => {
        pixel.remove();
    }, 300);
});


// PAGE TRANSITION

document.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        if (!href || href.startsWith("#")) return;

        e.preventDefault();

        document.body.style.transition = "0.3s";
        document.body.style.opacity = "0";

        setTimeout(() => {
            window.location.href = href;
        }, 300);
    });
});


// STATIC PIXEL STARS

for (let i = 0; i < 50; i++) {
    const star = document.createElement("div");

    Object.assign(star.style, {
        position: "fixed",
        width: "2px",
        height: "2px",
        background: "white",
        top: Math.random() * 100 + "%",
        left: Math.random() * 100 + "%",
        opacity: Math.random()
    });

    document.body.appendChild(star);
}


// FALLING PIXEL STARS

function createStar() {
    const star = document.createElement("div");

    Object.assign(star.style, {
        position: "fixed",
        width: "2px",
        height: "2px",
        background: "white",
        left: Math.random() * window.innerWidth + "px",
        top: "0px"
    });

    document.body.appendChild(star);

    let pos = 0;

    const fall = setInterval(() => {
        pos += 2;
        star.style.top = pos + "px";

        if (pos > window.innerHeight) {
            clearInterval(fall);
            star.remove();
        }
    }, 20);
}

setInterval(createStar, 500);