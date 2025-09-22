// Simple interaction & TTS script for A-Frame medicinal plants prototype
document.addEventListener('DOMContentLoaded', function(){
  const plants = {
    plant1: {
      name: "Tulsi (Holy Basil)",
      desc: "Tulsi is used in traditional medicine for respiratory problems, fever reduction, and boosting immunity."
    },
    plant2: {
      name: "Aloe Vera",
      desc: "Aloe Vera gel soothes skin, helps heal minor burns and wounds, and is used in many topical remedies."
    },
    plant3: {
      name: "Neem",
      desc: "Neem has antibacterial and antifungal properties and is used to treat skin conditions and infections."
    }
  };

  // UI elements
  const panel = document.getElementById('panel');
  const plantName = document.getElementById('plantName');
  const plantDesc = document.getElementById('plantDesc');
  const closePanel = document.getElementById('closePanel');
  const startBtn = document.getElementById('startBtn');
  const quizBtn = document.getElementById('quizBtn');

  const quizPanel = document.getElementById('quizPanel');
  const quizQuestion = document.getElementById('quizQuestion');
  const quizOptions = document.getElementById('quizOptions');
  const quizResult = document.getElementById('quizResult');
  const endQuiz = document.getElementById('endQuiz');

  let quizActive = false;
  let synth = window.speechSynthesis;

  function speak(text){
    if(!synth) return;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = 1.0;
    synth.speak(u);
  }

  function showPlant(id){
    const p = plants[id];
    plantName.textContent = p.name;
    plantDesc.textContent = p.desc;
    panel.classList.remove('hidden');
    speak(p.name + ". " + p.desc);
  }

  closePanel.addEventListener('click', ()=> {
    panel.classList.add('hidden');
    if(synth) synth.cancel();
  });

  // Start button to enable pointer lock / VR prompt
  startBtn.addEventListener('click', ()=> {
    // focus to scene for input, on mobile users can use Cardboard mode via browser menu
    const scene = document.querySelector('a-scene');
    scene.enterVR && scene.enterVR();
  });

  // Gaze/click handlers for plants (works with cursor fuse or mouse click)
  document.querySelectorAll('.interactive').forEach(el => {
    el.addEventListener('click', function(evt){
      if(quizActive) return; // disable plant info during quiz
      const id = el.id || el.parentElement.id;
      // map trigger ids to plant ids (t1->plant1 etc.)
      const map = { t1: 'plant1', t2: 'plant2', t3: 'plant3', plant1: 'plant1', plant2: 'plant2', plant3: 'plant3' };
      const pid = map[id];
      if(pid) showPlant(pid);
    });
  });

  // Quiz content
  const quiz = [
    {
      q: "Which plant is commonly used to soothe skin burns?",
      options: ["Tulsi", "Aloe Vera", "Neem"],
      answer: "Aloe Vera"
    },
    {
      q: "Which plant is known for antibacterial and antifungal properties?",
      options: ["Aloe Vera", "Tulsi", "Neem"],
      answer: "Neem"
    },
    {
      q: "Which plant is used traditionally for respiratory issues and immunity?",
      options: ["Tulsi", "Aloe Vera", "Neem"],
      answer: "Tulsi"
    }
  ];

  quizBtn.addEventListener('click', ()=> {
    startQuiz();
  });

  function startQuiz(){
    quizActive = true;
    quizPanel.classList.remove('hidden');
    document.getElementById('panel').classList.add('hidden');
    showQuizQuestion(0);
  }

  function showQuizQuestion(index){
    quizResult.textContent = '';
    if(index >= quiz.length){
      quizQuestion.textContent = "Quiz finished! Great job.";
      quizOptions.innerHTML = '';
      speak("Quiz finished! Great job.");
      return;
    }
    const item = quiz[index];
    quizQuestion.textContent = item.q;
    quizOptions.innerHTML = '';
    item.options.forEach(opt => {
      const b = document.createElement('button');
      b.textContent = opt;
      b.addEventListener('click', ()=> {
        if(opt === item.answer){
          quizResult.textContent = "Correct!";
          speak("Correct! " + item.answer);
          showQuizQuestion(index+1);
        } else {
          quizResult.textContent = "Wrong. Try next question.";
          speak("Wrong. The correct answer is " + item.answer);
          showQuizQuestion(index+1);
        }
      });
      quizOptions.appendChild(b);
    });
    // speak question
    speak(item.q);
  }

  endQuiz.addEventListener('click', ()=> {
    quizActive = false;
    quizPanel.classList.add('hidden');
    if(synth) synth.cancel();
  });

  // Optional: highlight plant when camera looks at it (using raycaster intersection)
  const camera = document.getElementById('camera');
  camera.addEventListener('componentchanged', (evt) => {
    // no-op placeholder
  });

  // Small helper: when loading on desktop, allow clicking on plants by clicking the visible proxies
  // Accessibility: allow keyboard focus and space to trigger (not implemented in this prototype)
});
