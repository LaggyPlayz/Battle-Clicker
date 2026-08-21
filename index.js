const clickSounds = [new Audio("clicking_sound1.wav"), 
                    new Audio("clicking_sound2.wav"),
                    new Audio("wrong_click.wav")];

const winSound = new Audio("win_battle.wav");
const loseSound = new Audio("lose_battle.wav");

var count = 0;
var data = [];
console.log(typeof data);

let element = document.getElementById("counter_txt");

// Add increment event listener on click
let increment_btn = document.getElementById("increment_btn");
console.log(increment_btn);
increment_btn.addEventListener("click", this.increment);

// update count value
function increment() {
    console.log("incrementing...");
    // let value = parseInt(element.innerText, 10)
    count += 1;
    element.textContent = count;
    // console.log(typeof value)

    // play click sound
    let clickSound = clickSounds[0];
    clickSound.currentTime = 0;
    clickSound.play();
}


let combo_element = document.getElementById("combo_log");
console.log(combo_element);

// Add save event listener on click
let add_button = document.getElementById("add_btn");
console.log(add_button);
add_button.addEventListener("click", this.add_attack);


// save unique count value
function add_attack() {
    if (data.includes(count) || count == 0) {
        // play wrong click sound
        let clickSound = clickSounds[2];
        clickSound.currentTime = 0;
        clickSound.volume = 0.5;
        clickSound.play();
        return;
    }
    
    console.log("saving...");
    
    // display & add data
    data.push(count);
    combo_element.textContent = "Combo List = [ " + data.join(" - ") + " ]";
    
    console.log(data);

    // reset counter
    count = 0;
    element.textContent = count;
    console.log("The current count is " + count)

    // play click sound
    let clickSound = clickSounds[1];
    clickSound.currentTime = 0;
    clickSound.play();
}

// Greeting user
let welcome_element = document.getElementById("welcome_p");
let name = "gamer", greeting = "Hello, ";

welcome_element.textContent = greeting + name;
welcome_element.textContent += "! 👋";


let enemy = document.getElementById("enemy");
let enemy_health = document.getElementById("enemy_health");
let health_value = 17;

enemy_health.textContent = "Health " + health_value;

enemy.src = "evil_goblin.png";
enemy.style.transform = "scale(0.8)";

// adding timer
let timer = document.getElementById("timer")

// setInterval(functionToRun, delay)
seconds = 30;
sounds = [winSound, loseSound]
startSequence(seconds, timer, health_value, enemy_health, sounds);
// let game_loop = setInterval(() => {
//     startTimer(seconds, timer);
//     health_value = updateResults(health_value, enemy_health);
// }, seconds*1000)
console.log(Math.floor(22.333333333333333333333))
function startSequence(startSeconds, timerElement, health_value, enemy_health, sounds) {
    let seconds = startSeconds
    let interval = setInterval(() => {
        if (seconds == 0) {
            clearInterval(interval);
            startBattle(startSeconds, timerElement, health_value, enemy_health, sounds);
            return;
        }
        seconds--;
        timerElement.textContent = seconds + " seconds";
    }, 1000);
}

function startBattle(startSeconds, timerElement, health_value, enemy_health, sounds) {
    console.log("Battle Started!")
    let damage = calc_damage(data);
    let new_health = health_value - damage;
    new_health = new_health > 0? new_health : 0;
    enemy_health.textContent = "Health " + new_health;
    if (new_health == 0) {
        play_sound(sounds[0])
    }
    else {
        play_sound(sounds[1])
    }

    data = [];
    count = 0;
    add_attack();
    updateResults(health_value, enemy_health);
    startSequence(startSeconds, timerElement, health_value, enemy_health, sounds);
}

function updateResults(health_value, enemy_health) {
    console.log("updating results...")
    let new_value = Math.pow(health_value, 1.1)
    new_value = Math.floor(new_value);
    enemy_health.textContent = "Health " + new_value;
    return new_value;
}

function play_sound(sound) {
    sound.currentTime = 0;
    sound.volume = 0.5;
    console.log("inside play_sound...")
    sound.play()
    .then(() => {
        console.log("sound played");
    })
    .catch(error => {
        console.log("Could not play sound:", error);
    });
    console.log("sound played")
}

function calc_damage(data) {
    console.log("calculating total damage...")
    let length = data.length;
    let damage = 0;
    let combo_scores = [1.2, 1.1];
    for(let i = 0; i < length; i++) {
        console.log(i);
        damage += data[i] * combo_scores[i%2];
    }
    damage = Math.floor(damage);
    console.log("total damage is " + damage);
    return damage;
}

