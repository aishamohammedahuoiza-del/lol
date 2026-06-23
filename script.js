let index = 0;
let pages = document.querySelectorAll(".page");

/* NAV */
function show(i){
pages.forEach(p=>p.classList.remove("active"));
if(pages[i]) pages[i].classList.add("active");
}

function next(){
index++;
show(index);
}

/* PASSWORD */
function check(){
let pass = document.getElementById("pass").value;

if(pass === "2506"){
document.getElementById("lock").classList.remove("active");
startIntro();
}else{
document.getElementById("error").innerText="Wrong code.";
}
}

/* INTRO */
function startIntro(){
document.getElementById("intro").classList.add("active");

let text="Loading memories of love... Scroll down";
let i=0;
let type=document.getElementById("type");

let t=setInterval(()=>{
type.innerText+=text[i];
i++;
if(i>=text.length){
clearInterval(t);
setTimeout(()=>next(),1500);
}
},80);
}

/* STRICT */
function strict(l){
let m=["","Mild… really?","Strict… correct.","Very strict… true.","Government level confirmed."];
document.getElementById("strictResult").innerText=m[l];
}

/* QUIZ */
function quiz(type){

let r = {
discipline:
"Correct. Certified Discipline Specialist. No degree needed—just experience living under her rules.",

prayer:
"True. If you forgot, she already knows. Spiritually connected 24/7.",

detective:
"Extremely accurate. Nothing gets past her. Not even silence.",

clean:
"Yes. Cleaning Enforcement Unit operates daily without breaks or salary.",

food:
"Most powerful department. You can be full and still hear: 'Have you eaten?'",

CHAIII:
"CANNOT GO A DAY WITHOUT 'INYA'"
};

document.getElementById("quizResult").innerText = r[type];
}
/* MEMORY */
function mem(i){

let m = [
"You didn’t just raise me. You shaped how I think, even when I didn’t understand it. Every correction had a future hidden inside it.",
"There were moments I thought you were too strict, but now I realize you were preparing me for a world that is far less forgiving than you ever were.",
"We argue sometimes, and I forget in the moment… but later I realize every single thing you said was meant to protect me.",
"You are stronger than I gave you credit for. You carried responsibilities I didn’t even notice, and still made life feel stable for me."
];

document.getElementById("memText").innerText = m[i];
}

/* HEART */
function heart(){

let h = [
"I used to think you were just strict… but now I see you were careful with me because the world isn’t.",
"You handled stress I never understood and still showed up every day like nothing was wrong.",
"If I ever become even half the strength you are, I’ll consider myself successful.",
"Even when I don’t say it, I appreciate everything you do more than you know."
];

document.getElementById("heartText").innerText =
h[Math.floor(Math.random()*h.length)];
}

/* REASONS */
function reason(){
let r=[
"You never gave up.",
"You built strength in silence.",
"You sacrificed more than I saw.",
"You love even when it's hard."
];
document.getElementById("reasonText").innerText=
r[Math.floor(Math.random()*r.length)];
}

/* ENVELOPE */
function openLetter(){
document.getElementById("letter").classList.remove("hidden");
}