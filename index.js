const orolt = document.querySelector(".orolt");
const input = document.querySelector("#input");
const btn = document.querySelector(".btn");
const history = document.querySelector(".history");
let count= 0




btn.addEventListener("click" , function () {

const parentDiv = document.createElement("div");
   let value= input.value;
   
    if(input.value === "") return;

    count=count+1;
    let newDiv = document.createElement("div");

    let p=document.createElement("p");
    
   
    p.textContent = input.value;
    newDiv.appendChild(p);
    parentDiv.appendChild(newDiv);
    
    

    let edit = document.createElement("button");
    edit.textContent= "edit";
    parentDiv.appendChild(edit);
  

    const deleted = document.createElement("button");
    deleted.textContent = "delete";
    parentDiv.appendChild(deleted);

    const done = document.createElement("button");
    done.textContent = "done"
    parentDiv.appendChild(done);


    parentDiv.style.display = "flex";
    parentDiv.style.flexDirection = "row";
    parentDiv.style.gap = "10px"
    edit.classList.add("edit");
    deleted.classList.add("deleted");
    parentDiv.classList.add("parentDiv");
    done.classList.add("done");
   


history.appendChild(parentDiv);



edit.addEventListener("click" , function () {
   
    
    

    if(edit.textContent === "edit") {
     const editt= document.createElement("input");
     editt.classList.add("editt")
     editt.value = p.textContent;
     newDiv.prepend(editt);
     p.style.display= "none";
     edit.textContent ="save";
     
    }
    else  {
        const editt = parentDiv.querySelector(".editt")
        p.textContent= editt.value;
        p.style.display= "block";
        edit.textContent ="edit";
        value = editt.value ;
        editt.style.display= "none";
    }
 })
done.addEventListener("click" ,  function (){
    if (done.textContent === "done"){
      newDiv.style.textDecoration="line-through";
      edit.style.display= "none";
      done.textContent= "back";
    }
    else {
        newDiv.style.textDecoration="none";
         edit.style.display= "block";
        done.textContent= "done";
    }
 })
   





deleted.addEventListener("click" , function (){
    
   
    parentDiv.remove();
  

 })

 input.value ="";

})
