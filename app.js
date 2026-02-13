const music = document.getElementById("music");

const sections = {
intro: document.getElementById("intro"),
quiz: document.getElementById("quiz"),
wheel: document.getElementById("wheelSection"),
final: document.getElementById("final"),
photo: document.getElementById("photoSection")
};

function show(section){
Object.values(sections).forEach(s=>s.classList.remove("active"));
section.classList.add("active");
}

// START
function startExperience(){
music.volume = 0.4;
music.play();
show(sections.quiz);
loadQuestion();
}

// QUESTIONS
const questions = [
"Mishel… ¿estás dispuesta a estar con este loco de múltiples personalidades que tanto te gusta?",
"En un futuro totalmente hipotético… ¿te animarías a darme 5 muchachitos? 😏",
"Si algún día me corto un brazo… ¿prometes al menos intentar suturarme?",
"Solo para fines estadísticos… ¿practicaste con alguien antes o soy tu mejor entrenamiento? 😌",
"bueeeee..."
];

let current = 0;

function loadQuestion(){

document.getElementById("question").innerText = questions[current];
const answers = document.getElementById("answers");
answers.innerHTML = "";

// LAST QUESTION (solo siguiente)
if(current === questions.length -1){

const btn = document.createElement("button");
btn.innerText = "Siguiente";
btn.onclick = nextQuestion;
answers.appendChild(btn);

return;
}

// botones normales
["Sí","Obvio"].forEach(text=>{
const btn = document.createElement("button");
btn.innerText = text;
btn.onclick = nextQuestion;
answers.appendChild(btn);
});

}

function nextQuestion(){
current++;

if(current >= questions.length){
show(sections.wheel);
drawWheel();
return;
}

loadQuestion();
}


// RULETA
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const spinBtnWheel = document.getElementById("spinBtnWheel");

const wheelOptions = ["Sí", "Sí (obvio)"];
let wheelRotation = 0; // grados

function drawWheel(){
  ctx.clearRect(0,0,300,300);
  const arc = (Math.PI * 2) / wheelOptions.length;

  for(let i=0;i<wheelOptions.length;i++){
    ctx.beginPath();
    ctx.fillStyle = i % 2 ? "#ff2e88" : "#ff6fae";
    ctx.moveTo(150,150);
    ctx.arc(150,150,150,i*arc,(i+1)*arc);
    ctx.fill();

    ctx.save();
    ctx.translate(150,150);
    ctx.rotate(i*arc + arc/2);
    ctx.fillStyle="white";
    ctx.font="bold 18px Arial";
    ctx.textAlign="right";
    ctx.fillText(wheelOptions[i], 135, 8);
    ctx.restore();
  }

  // centro
  ctx.beginPath();
  ctx.arc(150,150,32,0,Math.PI*2);
  ctx.fillStyle="#0f0f14";
  ctx.fill();
}

function spinWheel(){
  if (spinBtnWheel.disabled) return;

  spinBtnWheel.disabled = true;

  // Inicia con velocidad alta y desacelera
  let velocity = 28 + Math.random() * 10; // grados por frame (inicio)
  const friction = 0.985; // mientras más cerca de 1, más largo gira
  const minVelocity = 0.35;

  // Vueltas “mínimas” para que se sienta bonito
  const extraSpin = 720 + Math.random() * 720; // 2 a 4 vueltas extra
  const targetRotation = wheelRotation + extraSpin;
  let maxRotation = targetRotation;

  function animate(){
    wheelRotation += velocity;
    velocity *= friction;

    // asegura que haga varias vueltas antes de frenar
    if (wheelRotation < maxRotation) {
      // sigue
    } else {
      // cuando pase el objetivo, forzamos a que ya vaya frenando
      velocity = Math.min(velocity, 6);
    }

    canvas.style.transform = `rotate(${wheelRotation}deg)`;

    if (velocity > minVelocity) {
      requestAnimationFrame(animate);
    } else {
      // STOP
      navigator.vibrate?.([80,40,80]);

      // Pequeña pausa para que se sienta real
      setTimeout(() => {
        show(sections.final);
        spinBtnWheel.disabled = false;
      }, 500);
    }
  }

  requestAnimationFrame(animate);
}


// PHOTO
function showPhoto(){
navigator.vibrate?.([200,100,200]);
show(sections.photo);

// corazones
for(let i=0;i<20;i++){
const heart=document.createElement("div");
heart.innerHTML="❤️";
heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="-20px";
heart.style.fontSize="30px";
heart.style.transition="3s";
document.body.appendChild(heart);

setTimeout(()=>{
heart.style.top="100vh";
heart.style.opacity=0;
},100);

setTimeout(()=>heart.remove(),3000);
}
}
