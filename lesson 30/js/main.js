var wakeuptime;
var dstime;
var sleeptime;
var noon = 12;

function showCurrenttime(){
    var clock = document.getElementById("clock");

    var currenttime = new Date(); //krijohet nje objekt per oren aktuale

    var hours = currenttime.getHours();
    var minutes = currenttime.getMinutes();
    var seconds = currenttime.getSeconds();

    var meridian = "AM";

    if(hours >= noon){
        meridian = "PM";
    }

    if(minutes < 10){
        minutes = "0" + minutes;
    }

    if(seconds < 10){
        seconds = "0" + seconds;
    }

    var clocktime = hourss + ":" + minutes + ":" + seconds + " " + meridian;
    clock.innerText = clocktime;

    changeImage();
}

// -------------change image function-------------------

function changeImage(){
    var time = new Date().getHours();

    var imageHTML = document.getElementById("timeImage");

    var image = "fotot3/ds_clock.png";

    if(time === wakeuptime){
        image = "fotot3/morning.gif";
        console.log("morning");
    }
    else if(time === dstime){
        image = "fotot3/class.gif";
        console.log("class");
    }
    else if(time === sleeptime){
        image = "fotot3/night.gif";
        console.log("night");
    }

    imageHTML.src = image;
}

function updateClock(){
    var wakeupTimeSelector = document.getElementById("wakeupTimeSelector");
    wakeupTime = parseInt(wakeupTimeSelector.value);

    var dsTimeSelector = document.getElementById("dsTimeSelector");
    dsTime = parseInt(dsTimeSelector.value);

    var sleepTimeSelector = document.getElementById("sleepTimeSelector");
    sleepTime = parseInt(sleepTimeSelector.value);
}

updateClock();

var saveButton = document.getElementById("saveButton");
saveButton.addEventListener("click",updateClock);

setInterval(showCurrenttime,1000)
