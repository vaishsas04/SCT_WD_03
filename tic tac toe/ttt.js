const X_class='X';
const O_class='O';
let playerclass,computerclass;
const cells=document.querySelectorAll('[data-cell]');
const board=document.getElementById('Game');
const mbox=document.getElementById('Winner');
const mtext=document.getElementById('message-text');
const rbtn=document.getElementById('restart');
const selectx=document.getElementById('X-Selection');
const selecto=document.getElementById('O-Selection');
const winning=[
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
]
selectx.addEventListener('click',()=>startgame(X_class));
selecto.addEventListener('click',()=>startgame(O_class));

function startgame(selectedshape){
    playerclass=selectedshape;
    computerclass = selectedshape === X_class ? O_class : X_class;
    document.querySelector('.selection').classList.add('hidden');
    board.classList.remove('hidden');
    mbox.classList.add('hidden');

    cells.forEach(cell=>{
        cell.classList.remove(X_class,O_class);
        cell.textContent='';
        cell.addEventListener('click',handleClick,{once:true});

    });

}
function handleClick(e){
    const cell=e.target;
    cell.textContent=playerclass;
    cell.classList.add(playerclass);

    if(checkWin(playerclass)){
        endGame(false,playerclass);
    }else if(isDraw()){
        endGame(true);
    }else{
        switchturns();
    }

}
function switchturns(){
     playerclass = playerclass === X_class ? O_class : X_class;
}
function endGame(draw,winner=''){
    mbox.classList.remove('hidden');
    board.classList.add('hidden');
    if(draw){
        mtext.textContent="Its a draw";
    }else{
        mtext.textContent=`${winner} wins!!!!!!!`;
    }
}
function isDraw(){
    return[...cells].every(cell=>cell.classList.contains(X_class)||cell.classList.contains(O_class));
}
function checkWin(currentClass){
  return winning.some(combination => {
        return combination.every(index => {
            return cells[index].classList.contains(currentClass);

    

    });
});
}
rbtn.addEventListener('click', () => {
    document.querySelector('.selection').classList.remove('hidden');
    mbox.classList.add('hidden');
    board.classList.add('hidden');
});


