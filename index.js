const buttonColours = new Array("red", "blue", "green", "yellow");
gamePattern = [];
userClickedPattern = [];
var started = false;
var level = 0;

$(document).on("keypress", function (event) {

    if (!started) {
        $("#level-title").text("Level " + level);
        nextSequence();
        started = true;
    }
});

$(".btn").click(function () {
    var userChosenColour = $(this).attr('id');
    userClickedPattern.push(userChosenColour);
    // alert('Clicked element ID: ' + userChosenColour);
    playSound(userChosenColour);
    animatePress(userChosenColour);

    console.log(userClickedPattern);
    checkAnswer(userClickedPattern.length - 1);
});

function checkAnswer(currentLevel) {

    //3. Write an if statement inside checkAnswer() to check if the most recent user answer is the same as the game pattern. If so then log "success", otherwise log "wrong".
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {

        console.log("success");

        //4. If the user got the most recent answer right in step 3, then check that they have finished their sequence with another if statement.
        if (userClickedPattern.length === gamePattern.length) {
            userClickedPattern = [];
            //5. Call nextSequence() after a 1000 millisecond delay.
            setTimeout(function () {
                nextSequence();
            }, 1000);

        }

    } else {

        console.log("wrong");
        playSound("wrong");
        $("body").addClass("game-over");
        setTimeout(() => {
            document.body.classList.remove('game-over');
        }, 1000);
        $("#level-title").text("Game Over, Press Any Key to Restart");
        startOver()
    }

}

function startOver() {
    level = 0;
    gamePattern = [];
    userClickedPattern = [];
    started = false;
}
function nextSequence() {
    level++;
    $("#level-title").text("Level " + level);
    var randomNumber = Math.floor(Math.random() * 4);
    // console.log(randomNumber);
    var randomChosenColour = buttonColours[randomNumber];
    // console.log(randomChosenColour);
    gamePattern.push(randomChosenColour);
    console.log(gamePattern);

    $('#' + randomChosenColour).fadeOut(200, function () {
        $(this).fadeIn(200);
        playSound(randomChosenColour);
    });
}



function playSound(clickbtn) {
    const audio = new Audio('sounds/' + clickbtn + '.mp3');
    audio.play();
}

function animatePress(userclickbtn) {
    $("#" + userclickbtn).addClass("pressed");
    setTimeout(() => {
        document.getElementById(userclickbtn).classList.remove('pressed');
    }, 200);
}