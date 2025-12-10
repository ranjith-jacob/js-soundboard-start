// ! Elements

// Remember the 3 main steps:
// Element: grab your element from the DOM
// Event: add an event listener to the element
// Execution: add a function that runs when the event happens. Remember to console log inside the function to make sure your event listener is working

// const xz = document.querySelector("#hour"); //cached
// // console.log(xz);

// xz.addEventListener("click", (evt) => {
//     console.log(evt.target);
//     xSays.volume = 0.5; //a prop.
//     xSays.play() //calling a fn
// })

// const xSays = new Audio("../sounds/hour.wav");
// console.log(xSays);

//
const allButtons = document.querySelector("#player");
//console.log(allButtons);

allButtons.addEventListener("click", (evt) => {
    //console.log("please log the target", evt.target);
    //assign spec IDs to spec audio files

    const audioID = new Audio(`../sounds/${evt.target.id}.wav`);
    //template for sound files for any element

    audioID.volume = 0.5;
    audioID.play();
})

