let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#Reset_button");
let newgamebutton = document.querySelector("#new-button");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn0 = true; //player x, player o;
let x=0;
const winpattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetgame = () =>{
    turn0 = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    x=0;
};
    
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Box was clicked");
        x++;
    if(turn0){  //player0
        box.innerText = "O";
        turn0 = false;
    } else{  //playerX
        box.innerText = "X";
        turn0 = true;
    }
    box.disabled = true;

    let iswinner = checkWinner();//function
    if(!iswinner && x==9){
        checkdraw();
    }
    });
});

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
}

const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const showWinner = (winner) =>{
    msg.innerText=`congratulation , Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner  = () => {
    for(let pattern of winpattern){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val !="" && pos2val !="" && pos3val != ""){
            if(pos1val===pos2val && pos2val===pos3val){
                console.log("winner",pos1val);
                showWinner(pos1val);
                return true;
            }
        }
    }
};

const checkdraw = () =>{
    msg.innerText=`The match is draw`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    };


newgamebutton.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);

