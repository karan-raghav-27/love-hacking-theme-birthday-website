// ================= Element References =================
const output = document.getElementById("output");
const codeInput = document.getElementById("code-input");
const promptText = document.querySelector(".prompt");

// ================= Access Codes =================
const firstCode =   "2308";
const secondCode = "shree";

let stage = 1;
// 1 = Waiting for first code
// 2 = Waiting for second code
// 3 = Vault unlocked

// ================= Helpers =================
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeLine(text, speed = 35) {
    let line = document.createElement("div");
    output.appendChild(line);

    for (let i = 0; i < text.length; i++) {
        line.innerHTML += text[i];
        output.scrollTop = output.scrollHeight;
        await sleep(speed);
    }
}

async function loadingBar(title) {
    let line = document.createElement("div");
    output.appendChild(line);
    line.innerHTML = `${title}<br>[□□□□□□□□□□] 0%`;

    for (let i = 1; i <= 10; i++) {
        await sleep(250);
        let filled = "■".repeat(i);
        let empty = "□".repeat(10 - i);
        line.innerHTML = `${title}<br>[${filled}${empty}] ${i * 10}%`;
        output.scrollTop = output.scrollHeight;
    }
}

// ================= Input Handling =================
codeInput.addEventListener("keypress", function (e) {
    if (e.key !== "Enter") return;

    const inputVal = codeInput.value.trim();

    // ---------- STAGE 1 ----------
    if (stage === 1) {
        output.innerHTML += `<br>guest@system:~$ ********`;

        if (inputVal === firstCode) {
            stage = 2;
            codeInput.value = "";
            firstAccess();
        } else {
            output.innerHTML += `<br><span style="color:red;">ACCESS DENIED</span>`;
        }
    }

    // ---------- STAGE 2 ----------
    else if (stage === 2) {
        output.innerHTML += `<br>security@vault:~$ ********`;

        if (inputVal === secondCode) {
            stage = 3;
            output.innerHTML += `<br><span style="color:#0f0;">SECONDARY AUTHORIZATION SUCCESSFUL</span>`;
            codeInput.disabled = true;
            setTimeout(() => {
                revealSecretContent();
            }, 1000);
        } else {
            output.innerHTML += `<br><span style="color:red;">INVALID SECOND SECURITY CODE</span>`;
        }
    }

    // ---------- STAGE 3 ----------
    else {
        output.innerHTML += `<br>admin@vault:~$ ${inputVal}`;
        handleCommand(inputVal.toLowerCase());
    }

    codeInput.value = "";
    output.scrollTop = output.scrollHeight;
});

// ================= Boot Sequence =================
async function bootSequence() {
    await typeLine("");
    await typeLine("Connecting to Birthday Server...");
    await loadingBar("Establishing Secure Tunnel");
    await typeLine("Tunnel Established ✔");
    await sleep(400);

    await typeLine("");
    await typeLine("Scanning Memories...");
    await loadingBar("Reading Memory Blocks");
    await typeLine("Memory Scan Complete ✔");
    await sleep(400);

    await typeLine("");
    await typeLine("Decrypting Birthday Files...");
    await loadingBar("AES-256 Decryption");
    await typeLine("Decryption Successful ✔");
    await sleep(400);

    await typeLine("");
    await typeLine("Checking Security Keys...");
    await loadingBar("Authentication");
    await typeLine("Primary Vault Open ✔");
}

// ================= First Access (Stage 1 → 2) =================
async function firstAccess() {
    output.innerHTML += "<br>";
    await typeLine("ACCESS GRANTED", 45);
    await sleep(500);

    await bootSequence();
    await sleep(600);

    await typeLine("");
    await typeLine("########################################", 5);
    await typeLine("####   HAPPY BIRTHDAY 🎂   ####", 20);
    await typeLine("########################################", 5);
    await sleep(600);

    await typeLine("");
    await typeLine("Hope your day is filled with happiness ❤️", 25);
    await typeLine("Today isn't just another day...", 25);
    await typeLine("A hidden vault has been detected...", 25);
    await sleep(1000);

    await typeLine("");
    await typeLine("PRIMARY VAULT OPENED ✔", 30);
    await sleep(500);

    await typeLine("");
    await typeLine("WARNING :: SECONDARY ENCRYPTION ACTIVE", 30);
    await sleep(700);
    await typeLine("SECOND SECURITY CODE REQUIRED", 30);

    promptText.innerText = "security@vault:~$ ";
    codeInput.disabled = false;
    codeInput.focus();
}

// ================= Vault Reveal (Stage 2 → 3) =================
function glitchScreen() {
    const glitches = [
        "########## ERROR ##########",
        "MEMORY CORRUPTED...",
        "SIGNAL LOST...",
        "RESTORING CONNECTION...",
        "###########################"
    ];

    let i = 0;
    const interval = setInterval(() => {
        output.innerHTML += `<br><span style="color:red;">${glitches[i]}</span>`;
        output.scrollTop = output.scrollHeight;
        i++;
        if (i === glitches.length) {
            clearInterval(interval);
        }
    }, 180);
}

async function hackerLogs() {
    const logs = [
        "[OK] Connecting to Secret Server",
        "[OK] SSH Tunnel Established",
        "[OK] Reading Hidden Memories",
        "[OK] Loading Gallery",
        "[OK] Loading Video",
        "[OK] Mounting Vault",
        "[OK] AES-256 Verification",
        "[OK] Permission Granted"
    ];

    for (const log of logs) {
        await typeLine(log, 18);
        await sleep(250);
    }
}

async function decryptFiles() {
    const files = [
        "birthday.mp4",
        "photos.zip",
        "memories.txt",
        "cake.png",
        "music.mp3",
        "secret_letter.pdf"
    ];

    for (const file of files) {
        await loadingBar(`Decrypting ${file}`);
    }
}

async function launchVault() {
    await typeLine("");
    await typeLine("INITIALIZING SECRET VAULT", 25);
    await sleep(500);

    glitchScreen();
    await sleep(1300);

    await hackerLogs();
    await decryptFiles();

    await typeLine("");
    await typeLine("VAULT OPENED SUCCESSFULLY", 25);
    await typeLine("");
}

async function revealSecretContent() {
    output.innerHTML = "";
    await launchVault();

    output.innerHTML += `
        <br>
        <img src=" https://media.tenor.com/yGLBh_g35qMAAAAM/boom-bomb.gif" class="terminal-media fade">
    `;
    await sleep(700);


    output.innerHTML += `
        <audio id="music" autoplay loop>
             <source src="music/birthday.mp3" type="audio/mpeg">
        </audio>
    `;

    await typeLine("");
    await typeLine("Assets Loaded Successfully ✔");
    await typeLine("");
    await typeLine("Welcome Back Gudda ❤️");
    await typeLine("");
    await typeLine("Type 'help' to continue.");

    promptText.innerText = "admin@vault:~$ ";
    codeInput.disabled = false;
    codeInput.focus();
}

// ================= Command Handling (Stage 3) =================
function handleCommand(cmd) {
    cmd = cmd.trim().toLowerCase();

    switch (cmd) {
        case "help":     showHelp();       break;
        case "about":    about();          break;
        case "gallery":  gallery();        break;
        case "video":    playVideo();      break;
        case "music":    toggleMusic();    break;
        case "memories": memories();       break;
        case "letter":   secretLetter();   break;
        case "cake":     cake();           break;
        case "time":     showTime();       break;
        case "date":     showDate();       break;
        case "whoami":   whoami();         break;
        case "love":     love();           break;
        case "surprise": surprise();       break;
        case "matrix":   matrixMode();     break;
        case "clear":    output.innerHTML = ""; break;
        case "restart":  location.reload();     break;
        case "shutdown": shutdown();       break;
        case "":         break;
        default:
            output.innerHTML += `<br>bash: ${cmd}: command not found`;
    }

    output.scrollTop = output.scrollHeight;
}

function showHelp() {
    output.innerHTML += `
<br>
================ COMMANDS ================
help
about
gallery
video
music
memories
letter
cake
time
date
whoami
matrix
love
surprise
restart
shutdown
clear
=========================================
`;
}

function about() {
    output.innerHTML += `
<br>
TARGET INFORMATION
-----------------------
Status       : Birthday Mode 🎂
Security     : Maximum
Mission      : Celebrate
Threat Level : 0%
System       : Stable
`;
}

function whoami() {
    output.innerHTML += `
<br>
 You’re the kind of person whose smile could ruin my whole day’s focus in the best way.
Authentication Level : ROOT
`;
}

function showTime() {
    let now = new Date();
    output.innerHTML += `<br>${now.toLocaleTimeString()}`;
}

function showDate() {
    let now = new Date();
    output.innerHTML += `<br>${now.toDateString()}`;
}

function gallery() {
    output.innerHTML += `
        <br>
        <img src="images/photo1.jpg" class="terminal-media">
        <img src="images/photo2.jpg" class="terminal-media">
        <img src="images/photo3.jpg" class="terminal-media">
    `;
}

function playVideo() {
    output.innerHTML += `
        <br>
        <video class="terminal-media" controls>
            <source src="videos/birthday.mp4" type="video/mp4">
        </video>
    `;
}

function toggleMusic()
 {
    let music = document.getElementById("music");

    if (!music) {
        output.innerHTML += "<br>No music loaded.";
        return;
    }

    if (music.paused) {
        music.play();
        output.innerHTML += "<br>Music Playing 🎵";
    } else {
        music.pause();
        output.innerHTML += "<br>Music Paused ⏸";
    }
}

function memories() {
    output.innerHTML += `
<br>
Memory #1 ✔  First laugh...
Memory #2 ✔  Late night talks...
Memory #3 ✔  Best moments...
Memory #4 ✔  More memories waiting...
`;
}

function secretLetter() {
    output.innerHTML += `
<br>
Dear Gudda,

On your birthday today, I keep thinking about how lucky I am that you were born, and even luckier that somehow, in this huge world, our paths crossed.

You are the reason ordinary days feel special and even the smallest moments become memories I treasure. Your smile has a way of softening everything hard in my life, and your presence feels like home in a way I never knew I needed.

Today is about you — your kindness, your laughter, your stubbornness, your softness, all the little things that make you who you are. But for me, it’s also a celebration of all the love, comfort, and happiness you bring into my life without even trying.

I don’t just love you for who you are, I love the person I am when I’m with you: more patient, more hopeful, more myself. You make me want to be better, not because you ask me to, but because being loved by you makes me believe I can be.

On this special day, I wish for you everything you quietly hope for, everything your heart secretly asks for, and everything you truly deserve — peace, joy, success, and a love that never stops choosing you, over and over again.

Happy birthday, my love. Thank you for being you, and for letting me love you.

Always yours,
[Your Idiot..💕]
`;
}

function cake() {
    output.innerHTML += `
<pre>
      ★ ˚ · . ★ ˚ · . ★ ˚ · . ★ ˚ · . ★ ˚ · . ★ ˚ · . ★ ˚ · . ★
   🎈                                              🎈
        H  A  P  P  Y     B  I  R  T  H  D  A  Y
   🎈                                              🎈
 ★ ˚ · . ★ ˚ · . ★ ˚ · . ★ ˚ · . ★ ˚ · . ★ ˚ · . ★ ˚ · . ★

                    (   (   (   (   (
                     )   )   )   )   )
                  .-------------------.
                  |  🕯 🕯 🕯 🕯 🕯 🕯  |
                 _|___________________|_
                |=====================|
                |  H A P P Y   B D A Y |
                |=====================|
                |_____________________|
               (_______________________)


       🎉   🎊   🎁   🎈   🥳   🎈   🎁   🎊   🎉


        ╔═══════════════════════════════════════╗
        ║                                       ║
        ║     M A K E   A   W I S H  🌟         ║
        ║                                       ║
        ║   Ek aur saal, ek aur adventure —     ║
        ║   khush raho, mast raho, cake khao!   ║
        ║                                       ║
        ╚═══════════════════════════════════════╝


     🎈    🎈         🎈    🎈         🎈    🎈
      |     |          |     |          |     |

</pre>
`;
}

function love() {
    output.innerHTML += `
<br>
❤️
System Message
You are appreciated more than words can express.
Happy Birthday.
`;
}
 
 
function surprise() {
    output.innerHTML += `
<br>
🎁 Surprise Unlocked!
A secret gift has been discovered...
Mission Completed ✔
`;
}

function shutdown() {
    output.innerHTML = "";
    output.innerHTML += `
<pre>
Saving Memories...
Stopping Services...
Disconnecting...
Goodbye ❤️
</pre>
`;
    setTimeout(() => {
        location.reload();
    }, 5000);
}

function matrixMode() {
    document.body.classList.toggle("matrix");
    output.innerHTML += `
<br>
Matrix Mode Activated ✔
`;
}

// ================= Matrix Rain Background =================
(function initMatrixRain() {
    const canvas = document.getElementById("matrix");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();

    const chars = "アカサタナハマヤラワ0123456789ABCDEF".split("");
    const fontSize = 16;
    let columns = Math.floor(canvas.width / fontSize);
    let drops = Array(columns).fill(1);

    window.addEventListener("resize", () => {
        resize();
        columns = Math.floor(canvas.width / fontSize);
        drops = Array(columns).fill(1);
    });

    function draw() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#00ff00";
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(draw, 50);
})();