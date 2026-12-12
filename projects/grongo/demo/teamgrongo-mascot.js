const spinner = document.querySelector(".mascot-spinner");
const mascot = spinner.querySelector(".mascot");
const coordinates = document.querySelector("#grongo-coordinates");
const flipCount = document.querySelector("#flip-count");
const dialogue = document.querySelector(".grongo-dialogue");
const dialogueTitle = dialogue.querySelector(".grongo-dialogue-title");
const dialogueText = dialogue.querySelector(".grongo-dialogue-text");
const dialogueStatus = document.querySelector(".grongo-dialogue-status");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const restTime = 6500;

let angle = 0;
let lastFlipAngle = 0;
let flips = 0;
let lastReactionFlips = 0;
let frame = 0;
let tapTarget = null;
let drag = null;
let suppressClick = false;
let pauseUntil = 0;
let restTimer;
let dialogueTimer;
let milestoneVisible = false;

function currentDizziness() {
  return grongoDizziness.findLast(level => flips >= level.spins);
}

function showDialogue(message, milestone = false) {
  clearTimeout(dialogueTimer);
  milestoneVisible = milestone;
  dialogueTitle.textContent = message.title ?? "";
  dialogueTitle.hidden = !message.title;
  dialogueStatus.textContent = [message.title, message.text].filter(Boolean).join(" ");
  dialogue.classList.add("is-visible");

  const text = message.text;
  let characters = reducedMotion.matches || message.pause ? text.length : 2;
  function type() {
    dialogueText.textContent = text.slice(0, characters);
    if (characters < text.length) {
      characters += 1;
      dialogueTimer = setTimeout(type, 20);
    } else {
      dialogueTimer = setTimeout(() => {
        dialogue.classList.remove("is-visible");
        milestoneVisible = false;
      }, 3000);
    }
  }
  type();
}

function applyDizziness() {
  const level = currentDizziness();
  mascot.style.setProperty("--dizzy-hue", `${level.hue}deg`);
  mascot.style.setProperty("--dizzy-wobble", `${level.wobble}deg`);
  if (level.spins === 100) mascot.style.setProperty("--dizzy-glow", "#b785dc99");
}

function beginInteraction() {
  clearTimeout(restTimer);
  mascot.classList.remove("is-wobbling");
}

function rotateTo(degrees) {
  let completedTurns = Math.trunc((degrees - lastFlipAngle) / 360);
  if (completedTurns) {
    const nextFlips = flips + Math.abs(completedTurns);
    const crossedMilestones = grongoMilestones.filter(entry => flips < entry.spins && nextFlips >= entry.spins);
    const milestone = crossedMilestones.find(entry => entry.pause) ?? crossedMilestones.at(-1);
    if (milestone?.pause && !reducedMotion.matches) {
      completedTurns = Math.sign(completedTurns) * (milestone.spins - flips);
      degrees = lastFlipAngle + completedTurns * 360;
      pauseUntil = performance.now() + milestone.pause;
    }
    lastFlipAngle += completedTurns * 360;
    flips += Math.abs(completedTurns);
    flipCount.textContent = flips;
    applyDizziness();
    if (milestone) showDialogue(milestone, true);
  }
  setAngle(degrees);
}

function setAngle(degrees) {
  angle = degrees;
  // transform is supported by older iOS Safari versions that lack CSS rotate.
  mascot.style.transform = `rotate(${angle}deg)`;

  const turn = angle % 360;
  const latitude = Math.round(35 * Math.cos(turn * Math.PI / 180));
  const longitude = Math.round((turn + 33 + 540) % 360 - 180);
  const position = `${Math.abs(latitude)}° ${latitude < 0 ? "S" : "N"} · ${Math.abs(longitude)}° ${longitude < 0 ? "W" : "E"}`;
  if (coordinates.textContent !== position) coordinates.textContent = position;
}

function stopSpin() {
  cancelAnimationFrame(frame);
  frame = 0;
}

function coastToUpright(velocity = 0, target = null) {
  stopSpin();
  const start = angle;
  const projected = start + velocity * 500;
  const destination = target ?? Math.round(projected / 360) * 360;
  const distance = destination - start;
  if (reducedMotion.matches || distance === 0) {
    resetSpin();
    return;
  }

  const duration = Math.min(2400, 300 + Math.abs(distance) * .8);
  let previousTime = Math.max(performance.now(), pauseUntil);
  let elapsed = 0;
  // Match the release speed where possible, then ease to rest without overshooting.
  const slope = Math.max(0, Math.min(3, velocity * duration / distance));

  function advance(time) {
    if (time < pauseUntil) {
      frame = requestAnimationFrame(advance);
      return;
    }
    elapsed += Math.max(0, time - previousTime);
    previousTime = time;
    const progress = Math.min(1, elapsed / duration);
    const remaining = 1 - progress;
    const eased = progress * (slope * remaining ** 2 + progress * (3 - 2 * progress));
    rotateTo(progress === 1 ? destination : start + distance * eased);
    if (pauseUntil > time) previousTime = pauseUntil;
    else if (progress === 1) {
      resetSpin();
      return;
    }
    frame = requestAnimationFrame(advance);
  }

  frame = requestAnimationFrame(advance);
}

spinner.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || drag || performance.now() < pauseUntil) return;
  beginInteraction();
  suppressClick = false;
  drag = {
    id: event.pointerId,
    startX: event.clientX,
    x: event.clientX,
    time: event.timeStamp,
    velocity: 0,
    moved: false,
  };
  spinner.setPointerCapture(event.pointerId);
});

spinner.addEventListener("pointermove", (event) => {
  if (event.pointerId !== drag?.id) return;
  if (!drag.moved && Math.abs(event.clientX - drag.startX) < 5) return;

  if (!drag.moved) {
    stopSpin();
    tapTarget = null;
  }

  const degrees = (event.clientX - drag.x) * 2;
  const elapsed = Math.max(8, event.timeStamp - drag.time);
  if (performance.now() >= pauseUntil) {
    rotateTo(angle + degrees);
    drag.velocity = Math.max(-3, Math.min(3, degrees / elapsed));
  }
  drag.x = event.clientX;
  drag.time = event.timeStamp;
  drag.moved = true;
});

function endDrag(event) {
  if (event.pointerId !== drag?.id) return;
  suppressClick = drag.moved || event.type !== "pointerup";
  if (drag.moved) {
    const releaseSpeed = event.type === "pointerup"
      ? drag.velocity * Math.exp(-(event.timeStamp - drag.time) / 120)
      : 0;
    coastToUpright(releaseSpeed);
  }
  drag = null;
}

spinner.addEventListener("pointerup", endDrag);
spinner.addEventListener("pointercancel", endDrag);
spinner.addEventListener("lostpointercapture", endDrag);

spinner.addEventListener("click", (event) => {
  if ((event.detail && suppressClick) || performance.now() < pauseUntil) return;
  beginInteraction();
  if (reducedMotion.matches) {
    rotateTo(lastFlipAngle + 360);
    resetSpin();
    return;
  }
  tapTarget = (tapTarget ?? Math.ceil(angle / 360) * 360) + 360;
  coastToUpright(1.8, tapTarget);
});

spinner.addEventListener("keydown", (event) => {
  if (event.key === "Escape") resetSpin();
});

function resetSpin() {
  stopSpin();
  tapTarget = null;
  pauseUntil = 0;
  lastFlipAngle = 0;
  setAngle(0);

  if (flips !== lastReactionFlips) {
    const level = currentDizziness();
    if (level.wobble && !reducedMotion.matches) mascot.classList.add("is-wobbling");
    if (!milestoneVisible) {
      const lines = Math.random() < .05 ? grongoRareLines : level.lines;
      showDialogue({ text: `* ${lines[Math.floor(Math.random() * lines.length)]}` });
    }
    lastReactionFlips = flips;
  }

  clearTimeout(restTimer);
  restTimer = setTimeout(() => {
    mascot.style.removeProperty("--dizzy-hue");
    mascot.style.removeProperty("--dizzy-glow");
    mascot.classList.remove("is-wobbling");
  }, restTime);
}

reducedMotion.addEventListener("change", resetSpin);
