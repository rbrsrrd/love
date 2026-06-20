const steps = {
    2: {
        text: "عندي سوال لك ",
        video: "shaun2.mp4",
        buttons: [{ text: "تفضل؟", next: 3 }]
    },
    3: {
        text: "تحبيني؟ 🍇",
        video: "shaun3.mp4",
        buttons: [
            { text: "إي 🙈", next: 5 },
            { text: "لا 🥺", next: 4, isNoBtn: true }
        ]
    },
    4: {
        text: "لا تكذبين 🧐 تحبيني ولا  لا؟",
        video: "shaun4.mp4",
        buttons: [
            { text: "إي 😅", next: 5 },
            { text: "لا 🥺", next: 4, isNoBtn: true }
        ]
    },
    5: {
        text: "ونا بحبك كثيرر 🥺❤️ وعندي رساله لك ؟ 💌🐐",
        video: "shaun5.mp4",
        buttons: [
            { text: "إي 😍", next: "GO_TO_ENVELOPE" }
        ]
    }
};

// تم إصلاح المسافات بين الكلمات ليعمل الالتفاف التلقائي بشكل ممتاز
const fullMessage = "أحبك يا صبا يا روح روحي ونبض قلبي.. وجودك معي أحلى نعمة بالدنيا الله لا يحرمني منك ومن طيبة قلبك يا كل دنيتي انت  ❤️✨ دمتي لقلبي دائماً وأبداً.";

const audio = document.getElementById("bg-music");
const playBtn = document.getElementById("playBtn");
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");
const currentTimeTxt = document.getElementById("current-time");
const durationTxt = document.getElementById("duration");

let isEnvelopeOpened = false;

createBackgroundHearts();

function nextStep(stepId) {
    if (stepId === "GO_TO_ENVELOPE") {
        document.getElementById("story-scene").classList.remove("active");
        document.getElementById("envelope-scene").classList.add("active");
        return;
    }

    const step = steps[stepId];
    if (!step) return;

    const videoEl = document.getElementById("shaun-video");
    videoEl.src = step.video;
    videoEl.play();

    document.getElementById("story-text").innerText = step.text;

    const btnContainer = document.getElementById("btn-container");
    btnContainer.innerHTML = "";
    
    step.buttons.forEach(b => {
        const button = document.createElement("button");
        button.className = "btn";
        button.innerText = b.text;
        
        if (b.isNoBtn) {
            button.id = "runaway-btn";
            button.onmouseover = moveNoButton;
            button.ontouchstart = moveNoButton;
        } else {
            button.onclick = () => nextStep(b.next);
        }
        btnContainer.appendChild(button);
    });
}

// دالة هروب احترافية تعتمد على كامل مساحة الشاشة المتوفرة
function moveNoButton() {
    const btn = document.getElementById("runaway-btn");
    if (!btn) return;
    
    // حساب الحدود القصيرة لضمان بقاء الزر داخل الشاشة المرئية
    const maxX = window.innerWidth - btn.offsetWidth - 40;
    const maxY = window.innerHeight - btn.offsetHeight - 40;
    
    const randomX = Math.random() * maxX + 20;
    const randomY = Math.random() * maxY + 20;
    
    btn.style.position = "fixed";
    btn.style.left = randomX + "px";
    btn.style.top = randomY + "px";
    btn.style.transform = "none"; // إلغاء الترانزليت القديم لمنع التداخل
}

function handleEnvelopeClick() {
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;

    const container = document.getElementById("envelopeContainer");
    container.classList.add("open");

    setTimeout(() => {
        startTypingEffect();
    }, 600);
}

function startTypingEffect() {
    let index = 0;
    const textEl = document.getElementById("typing-text");
    textEl.innerText = "";
    
    function type() {
        if (index < fullMessage.length) {
            textEl.innerText += fullMessage.charAt(index);
            index++;
            textEl.scrollTop = textEl.scrollHeight;
            setTimeout(type, 50); 
        } else {
            document.getElementById("nextToMusicBtn").style.display = "inline-block";
        }
    }
    type();
}

function goToMusicScene() {
    document.getElementById("envelope-scene").classList.remove("active");
    document.getElementById("music-scene").classList.add("active");
    
    audio.play().catch(() => {});
    playBtn.innerText = "⏸";
    startPlayerHearts();
}

function toggleMusic() {
    if (audio.paused) {
        audio.play();
        playBtn.innerText = "⏸";
    } else {
        audio.pause();
        playBtn.innerText = "▶";
    }
}

function forwardAudio() { audio.currentTime += 5; }
function backAudio() { audio.currentTime -= 5; }

audio.addEventListener("timeupdate", () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = isNaN(progress) ? "0%" : progress + "%";
    
    let curMins = Math.floor(audio.currentTime / 60);
    let curSecs = Math.floor(audio.currentTime % 60);
    if (curSecs < 10) curSecs = "0" + curSecs;
    currentTimeTxt.innerText = curMins + ":" + curSecs;

    let durMins = Math.floor(audio.duration / 60);
    let durSecs = Math.floor(audio.duration % 60);
    if (curSecs < 10) curSecs = "0" + curSecs;
    durationTxt.innerText = isNaN(durMins) ? "0:00" : durMins + ":" + durSecs;
});

progressBar.addEventListener("click", (e) => {
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    audio.currentTime = (clickX / width) * audio.duration;
});

function restartStory() {
    audio.pause();
    audio.currentTime = 0;
    playBtn.innerText = "▶";
    
    isEnvelopeOpened = false;
    document.getElementById("envelopeContainer").classList.remove("open");
    document.getElementById("typing-text").innerText = "";
    document.getElementById("nextToMusicBtn").style.display = "none";

    document.getElementById("music-scene").classList.remove("active");
    document.getElementById("story-scene").classList.add("active");
    
    const videoEl = document.getElementById("shaun-video");
    videoEl.src = "shaun1.mp4";
    videoEl.play();
    
    document.getElementById("story-text").innerText = "أانت صبا ؟ 🐑";
    document.getElementById("btn-container").innerHTML = '<button class="btn" onclick="nextStep(2)">نعم?</button>';
}

function createBackgroundHearts() {
    const bg = document.getElementById("heartsBg");
    setInterval(() => {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerText = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 4) + "s";
        bg.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }, 450);
}

function startPlayerHearts() {
    const container = document.getElementById("playerHearts");
    setInterval(() => {
        if (!document.getElementById("music-scene").classList.contains("active") || audio.paused) return;
        const miniHeart = document.createElement("div");
        miniHeart.className = "mini-heart";
        miniHeart.innerText = ["❤️", "💖", "💜", "💕"][Math.floor(Math.random() * 4)];
        
        const randomX = (Math.random() * 80 - 40) + "px";
        miniHeart.style.setProperty('--randomX', randomX);
        miniHeart.style.left = (Math.random() * 60 + 20) + "%";
        
        container.appendChild(miniHeart);
        setTimeout(() => miniHeart.remove(), 2000);
    }, 300);
}

function triggerMoreHearts() {
    for(let i=0; i<15; i++) {
        setTimeout(() => {
            const bg = document.getElementById("heartsBg");
            const heart = document.createElement("div");
            heart.className = "heart";
            heart.innerText = "💖";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize = "26px";
            heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
            bg.appendChild(heart);
            setTimeout(() => heart.remove(), 4000);
        }, i * 100);
    }
}