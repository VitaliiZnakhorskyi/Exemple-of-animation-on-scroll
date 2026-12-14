let addApproachButton = document.querySelector('.addApproach');
let approachButton = document.querySelector('.approach_button');
let approachZone = document.querySelectorAll('.approach_zone');
let approach = document.querySelectorAll('.approach');

let exercise = document.querySelectorAll('.exercise');

let exerciseButton = document.querySelector('.addExercise_button');
let addExerciseButton = document.querySelector('.addExercise');

let treining = document.querySelector('.treining');

treining.addEventListener('click', function (event) {
    let button = event.target.closest('.addApproach');
    if (!button) return;
    let exercise = button.closest('.exercise');
    if (!approach) return;
    let approachZones = exercise.querySelectorAll('.approach_zone');
    let lastApproachZone = approachZones[approachZones.length - 1];
    if (!lastApproachZone) return;
    let cloneApproachZone = lastApproachZone.cloneNode(true);
    cloneApproachZone.querySelector(".summ").textContent = "";
    cloneApproachZone.querySelectorAll('input').forEach(function (input) {
        input.value = '';
    });
    lastApproachZone.after(cloneApproachZone);
});


addExerciseButton.addEventListener("click", function () {
    let newExercise = document.createElement('div');
    newExercise.innerHTML = `Exercise (вправа)`;
    exerciseButton.before(newExercise);
    newExercise.classList.add('exercise');
    let exercise = document.querySelectorAll('.exercise');
    let lastExercise = exercise[exercise.length - 1];
    console.log(lastExercise);
    let previousElementOfLastExercise = lastExercise.previousElementSibling;
    console.log(previousElementOfLastExercise);
    let lastElemCildPreviousElementOfLastExercise = previousElementOfLastExercise.lastElementChild;
    console.log(lastElemCildPreviousElementOfLastExercise);
    lastElemCildPreviousElementOfLastExercise.remove();
    let newApproach = document.createElement('div');
    newApproach.innerHTML = `Approach (підхід)`;
    lastExercise.append(newApproach);
    newApproach.classList.add('approach');
    let newApproachZone = document.createElement('div');
    newApproach.append(newApproachZone);
    newApproachZone.classList.add('approach_zone');
    console.log(newApproachZone);
    let newInputWeight = document.createElement('input');
    newApproachZone.append(newInputWeight);
    newInputWeight.classList.add('weight');
    newInputWeight.setAttribute('placeholder', 'Weight');
    let newInputHowMutch = document.createElement('input');
    newApproachZone.append(newInputHowMutch);
    newInputHowMutch.classList.add('howMutch');
    newInputHowMutch.setAttribute('placeholder', 'Reps');
    let newSumm = document.createElement('div');
    newApproachZone.append(newSumm);
    newSumm.classList.add('summ');
    let newApprochButtonZone = document.createElement('div');
    lastExercise.append(newApprochButtonZone);
    newApprochButtonZone.classList.add('approach_button');
    console.log(newApprochButtonZone);
    let newApproachButton = document.createElement('button');
    newApprochButtonZone.append(newApproachButton);
    newApproachButton.innerHTML = `+ Add Approach`;
    newApproachButton.classList.add('addApproach');
});

document.addEventListener('input', function (event) {
    if (
        event.target.classList.contains("weight") ||
        event.target.classList.contains("howMutch")
    ) {
        const approach = event.target.closest(".approach_zone");

        const weight = approach.querySelector(".weight").value;
        const reps = approach.querySelector(".howMutch").value;

        const summ = approach.querySelector(".summ");

        summ.textContent = weight * reps;
        calculateTotal()
    }
});

function calculateTotal() {
    let total = 0;
    document.querySelectorAll(".summ").forEach(function (item) {
        total += Number(item.textContent) || 0;
    });
    document.querySelector(".allSumm").textContent = total;
}
