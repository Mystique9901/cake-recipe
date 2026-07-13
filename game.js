const mainCon = document.getElementById("mainCon"); 


console.log(
    "main con connected "
); 



recipes.forEach(x =>{
    let subCon = document.createElement("div"); 
    subCon.className = "subCon"; 
    
    let imgCon = document.createElement("div"); 
    imgCon.className = "imgDiv"; 
    let img = document.createElement("img");
    img.className = "img" ; 
    img.src = x.image; 
    
    let nameCon = document.createElement("div");
    nameCon.className = "name"; 
    nameCon.innerHTML = x.name ; 

    let ingredientsCon = document.createElement("div"); 
    ingredientsCon.className = "items"; 

    for(let i = 0 ; i < x.ingredients.length ; i++ ) {
        console.log(x.ingredients[i]); 

        let item = document.createElement("s"); 
        item.innerHTML = x.ingredients[i]; 
        item.className = "sitem";
        ingredientsCon.appendChild(item); 
    
    }
    
    let btn = document.createElement("div"); 
    btn.innerHTML = "View Recipe"; 
    btn.className = "btn"; 

    btn.addEventListener("click", ()=>{
        window.location.href = `detail.html?id=${x.id}`; 

    }); 


    imgCon.appendChild(img); 

    subCon.appendChild(imgCon); 
    subCon.appendChild(nameCon); 
    subCon.appendChild(ingredientsCon); 
    subCon.appendChild(btn); 

    mainCon.appendChild(subCon); 

    
}); 