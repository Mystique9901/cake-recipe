console.log("This si work king "); 

const dom = {title : document.getElementById("recipName") , img : document.getElementById("full") , listcon : document.getElementById("itemsBox") , stepcon : document.getElementById("stepCon") , back : document.getElementById("back") }; 




const params = new URLSearchParams(window.location.search); 
const id = Number(params.get("id")); 

const recipe = recipes.find( r => r.id === id); 

console.log(dom.title); 

dom.title.innerHTML = recipe.name ; 
console.log(recipe.image); 

dom.img.src = recipe.image ; 

console.log(recipe.ingredients); 




recipe.ingredients.forEach( x => {

    let li = document.createElement("li"); 
    li.innerHTML = x ; 

    dom.listcon.appendChild(li); 
}); 


Object.entries(recipe.prepare).forEach(([key, value]) =>{
    let step = document.createElement("div"); 
    step. innerHTML = ` ${key}    : ${value}`; 
    dom.stepcon.appendChild(step); 

    let space = document.createElement("div"); 
    space.className = "space"; 

    dom.stepcon.appendChild(space); 
})
