let h5 = document.querySelector("h5")

let btn = document.querySelector("#add")

let check = 0

btn.addEventListener("click",function(){
    if(check == 0){

    h5.innerHTML=" Add Friends"
    h5.style.color="green"
    btn.innerHTML = "Remove Friend"
    check = 1
    }
    else{
        h5.innerHTML="Stranger"
        h5.style.color="red"
         btn.innerHTML = "Add Friends"
        check = 0
    }
})
   