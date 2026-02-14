const scenes = document.querySelectorAll(".scene");

let current = 0;

function nextScene(){
  scenes[current].classList.remove("active");
  current++;
  if(current < scenes.length){
    scenes[current].classList.add("active");
  }
}

/* Scene 1 animation */
setTimeout(()=>{
  document.querySelector(".gift").classList.add("open");
},1000);

setTimeout(()=>{
  document.querySelector(".items").classList.add("show");
  document.querySelector(".caption").classList.add("show");
},2000);

setTimeout(nextScene,5000);

/* Scene 2 */
setTimeout(()=>{
  document.querySelector(".plane").classList.add("fly");
},6000);

setTimeout(()=>{
  document.querySelector(".tag").classList.add("show");
},8000);

setTimeout(nextScene,11000);

/* Scene 3 */
setTimeout(nextScene,15000);