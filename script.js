const buttonEl = document.getElementById("roll-button");
const rollEl = document.getElementById("dice");
let rollHistory = [];
const rollHistoryEl = document.getElementById("roll-history");




function rollFace(){

    const randomResult = Math.floor(Math.random() * 6) + 1;
    const finalresult = getRollFace(randomResult);
   rollEl.innerHTML = finalresult;
   rollHistory.push(finalresult)
   scoreRoll();
   
}

function scoreRoll(){

    rollHistoryEl.innerHTML = '';

    for (let i = 0; i < rollHistory.length; i++){

        const listItem = document.createElement("li");
        listItem.innerHTML = `Roll ${i + 1 } : <span>${rollHistory[i]}</span>`
        rollHistoryEl.appendChild(listItem)
    }

}

function getRollFace(randomResult){

    switch(randomResult){

        case 1:
            return '&#9856';
         case 2:
            return '&#9857';
         case 3:
            return '&#9858';
         case 4:
            return '&#9859';
         case 5:
            return '&#9860';
         case 6:
            return '&#9861';
        default :
        return '';
    }
}


buttonEl.addEventListener("click", ()=>{

    rollEl.classList.add("roll-animation");

    setTimeout(() => {
        
        rollEl.classList.remove("roll-animation")
    }, 1000);

    rollFace();

})