const mainCon = document.getElementById("mainCon"); 


console.log(
    "main con connected "
); 

const recipes =[{
    id : 1 , 
    name: "Simple White Cake",
    image: "https://www.allrecipes.com/thmb/59OSrdhzFypyNdLt3b-vw-MqSPY=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/17481-simple-white-cake-DDMFS-4x3-89bf9ff32d0c40179a3d752d4d25f22a.jpg", 
    ingredients : ["1 cup white sugar", "½ cup unsalted butter, softened", "2 large eggs, room temperature", 
        "2 teaspoons vanilla extract ", "1 ½ cups all-purpose flour", "1 ¾ teaspoons baking powder",
        "1/4 teaspoon table salt", "½ cup whole milk, room temperature"
    ] , 
    prepare : {
        step1 : "Gather all ingredients. Preheat the oven to 350 degrees F (175 degrees C). Grease and flour a 9-inch square cake pan.", 
        step2 : "Beat sugar and butter together in a mixing bowl with an electric mixer until lighter in color and fluffy, 3 to 4 minutes. Add eggs, one at a time, beating briefly after each addition, 30 seconds total. Mix in vanilla, about 15 seconds.",
        step3 : "Whisk flour, baking powder, and salt in a separate bowl. With mixer on low speed, add flour mixture to butter mixture in 3 batches, alternating with milk, beginning and ending with flour. Mix just until combined stopping to scrape down sides if needed, about 2 minutes.",
        step4 : "Spread cake batter into the prepared pan.",
        step5 : "Bake cake in the preheated oven until a toothpick inserted into the center comes out clean, about 30 minutes.",
        step6 : "Remove cake from the oven and let cool in pan on a wire rack for 10 minutes. Invert cake onto wire rack; remove pan and let cake cool completely before frosting. Enjoy!"
    }

},  {
    id : 2 , 
    name : "Silver White Cake",
    image : "https://www.allrecipes.com/thmb/UptgXzCra-o8R8NvMRfWag0gpNg=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/198384-ebc9a42cf4a043408357ab02b27c7bd0.jpg",
    ingredients :  ["2 ¼ cups cake flour", "1 ½ cups white sugar", "3 ½ teaspoons baking powder","1 teaspoon salt","½ cup shortening", "1 cup milk" , "1 teaspoon vanilla extract", "4 egg whites" ], 
    prepare : {
        step1 : "Preheat oven to 350 degrees F (175 degrees C). Grease and flour baking pan; 9x13 inch, or 2 round 9 inch pans.", 
        step2 : "In a large bowl, measure flour, sugar, baking powder, salt, shortening, milk and the vanilla into a large mixing bowl. Beat 2 minutes on high speed, scraping bowl occasionally.",
        step3 : "In a large glass or metal mixing bowl, beat egg whites until stiff peaks form. Fold 1/3 of the whites into the batter, then quickly fold in remaining whites until no streaks remain.", 
        step4 : "Pour batter into pan(s), Bake 9x13 inch cake for 35 to 40 minutes. If using 9 inch rounds, bake 30 to 35 minutes. A toothpick inserted into the cake will come out clean."
    }

}, {
    id : 3 , 
    name : "Almond Rhubarb Coffee Cake", 
    image : "https://www.allrecipes.com/thmb/BmbVYXC_hxntsfWKCGzW7mu6NMg=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/6474852-62188b56601b40bc805afd9e8106f213.jpg", 
    ingredients : ["2 ½ cups all-purpose flour", "1 teaspoon salt", "1 teaspoon baking soda", "1 ½ cups packed brown sugar", "⅔ cup vegetable oil", "1 large egg", "1 teaspoon vanilla extract", "1 cup milk", "1 ½ cups rhubarb, chopped", "½ cup sliced almonds"], 
    prepare : {
        step1 : "Preheat the oven to 350 degrees F (175 degrees C). Grease two 9-inch round cake pans.",
        step2 : "Combine flour, salt, and baking soda together in a medium bowl.",
        step3 : "Beat brown sugar, oil, egg, and vanilla with an electric mixer in a large bowl until smooth. Add flour mixture and milk, alternately, until combined. Stir in rhubarb and 1/2 cup almonds until incorporated. Pour into the prepared pans",
        step4 : "Mix white sugar and melted butter together with a fork in a small bowl; stir in 1/4 cup almonds, then sprinkle over batter.",
        step5 : "Bake in the preheated oven until a toothpick inserted into the center comes out clean, 30 to 35 minutes."
    }
}, {
    id : 4 , 
    name : "Chocolate Lava Cake with Coconut and Almond", 
    image : "https://www.allrecipes.com/thmb/0PrhySLbPuX2fjKS_jskm-lqCU4=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/276302chocolate-lava-cake-with-coconut-and-almondYoly4x3-e2cc0daaf6cc4a889c5be448f5dd7461.jpg", 
    ingredients : ["1 ½ ounces dark chocolate, chopped", "1 ½ ounces milk chocolate, chopped", "1 ounce almond paste, cut into small cubes", "2 tablespoons butter, cut into small cubes", "2 tablespoons white sugar", "1 egg, at room temperature","1 egg yolk, at room temperature", "1 tablespoon all-purpose flour", "4 teaspoons coconut flakes", "1 teaspoon powdered sugar, or to taste" ], 
    prepare : {
        step1 : "Preheat the oven to 450 degrees F (230 degrees C). Grease and flour two 4-ounce ramekins, tapping out any excess flour.",
        step2 : "Place dark chocolate, milk chocolate, almond paste, and butter in a microwave-safe bowl. Microwave on high for 20 seconds at a time until butter is melted and mixture is hot, 1 to 1 1/2 minutes. Set aside and allow chocolate to continue melting for 1 minute longer. Whisk mixture until smooth but slightly grainy from the almond paste.", 
        step3 : "Combine sugar, egg, and egg yolk in a small bowl; beat with an electric mixer until it becomes very light lemon yellow in color and has doubled or tripled in volume. Fold cooled melted chocolate mixture into egg and sugar mixture until well incorporated. Stir in flour. Divide batter evenly between the prepared ramekins and sprinkle coconut flakes on top.", 
        step4 : "Bake in the preheated oven until the sides are firm but centers are still soft, 7 to 8 minutes. Allow to rest for 1 minute, then carefully invert ramekins on dessert plates and dust with powdered sugar. Serve immediately."
    }
}, {
    id : 5 , 
    name : "Chocolate Eclair Dessert", 
    image : "https://www.allrecipes.com/thmb/3G5dITQqD5eBqK7XHbAtEAFL0Q8=/0x512/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/AR-19009-chocolate-eclair-dessert-DDMFS-beauty-4x3-f030271f65164709972ff0bb65177d4b.jpg", 
    ingredients : ["2 individual packages graham crackers", "3 cups cold milk", "2 (3 ounce) packages instant vanilla pudding mix", "1 (8 ounce) container frozen whipped topping, thawed" , "1 (16 ounce) package prepared chocolate frosting"], 
    prepare : {
        step1 : "Gather all ingredients.", 
        step2 : "Line the bottom of a 9x13-inch pan with a single layer of graham crackers.", 
        step3 : "Combine cold milk and pudding in a large bowl; whisk briskly for 2 minutes.", 
        step4 : "Mix whipped topping into pudding mixture until combined.", 
        step5 : "Spread 1/2 of the pudding mixture over graham cracker layer.", 
        step6 : "Top with another layer of graham crackers. Cover with remaining pudding. Top with a final layer of graham crackers.", 
        step7 : "Frost the top layer with chocolate frosting.", 
        step8 : "Refrigerate for at least 2 hours before serving. This will allow graham crackers time to soften."
    }
} , {
    id : 6 , 
    name : "Chantal's New York Cheesecake", 
    image : "https://www.allrecipes.com/thmb/_lGKnVzJL12N6mUhO4yMGhdYiIw=/0x512/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/8350-chantals-new-york-cheesecake-DDMFS-4x3-426569e82b4142a6a1ed01e068544245.jpg", 
    ingredients : ["15 graham crackers, crushed", "15 graham crackers, crushed", "4 (8 ounce) packages cream cheese", "1 ½ cups white sugar", "¾ cup milk", "4 large eggs", "1 cup sour cream", "¼ cup all-purpose flour", "1 tablespoon vanilla extract"], 
    prepare : {
        step1 : "Preheat the oven to 350 degrees F (175 degrees C). Grease a 9-inch springform pan.", 
        step2 : "Mix graham cracker crumbs and melted butter together in a medium bowl until well combined.", 
        step3 : "Press onto the bottom of the prepared pan to make a packed crust.", 
        step4 : "Mix cream cheese and sugar together in a large bowl until smooth. Blend in milk, then mix in eggs, one at a time, until just combined.", 
        step5 : "Add sour cream, flour, and vanilla; mix until smooth.", 
        step6 : "Pour filling onto prepared crust. Bake in the preheated oven for 1 hour.", 
        step7 : "Turn the oven off; let cheesecake cool in the oven with the door closed for 5 to 6 hours to prevent cracking. Chill in the refrigerator until serving."
    }
} , {
    id : 7  ,
    name : "White Chocolate Rasberry Cheesecake", 
    image : "https://imagesvc.meredithcorp.io/v3/mm/image?url=https%3A%2F%2Fstatic.onecms.io%2Fwp-content%2Fuploads%2Fsites%2F43%2F2022%2F12%2F01%2F1x1-GOLDMAN_ALR0123_Faves_Cheesecake_6464.jpg&q=60&c=sc&poi=auto&orient=true&h=512", 
    ingredients : ["1 cup chocolate cookie crumbs", "¼ cup butter, melted", "3 tablespoons white sugar", "1 (10 ounce) package frozen raspberries", "½ cup water", "2 tablespoons white sugar", "2 teaspoons cornstarch", "2 cups white chocolate chips", "½ cup half-and-half cream", "3 (8 ounce) packages cream cheese, softened", "½ cup white sugar", "3 large eggs", "1 teaspoon vanilla extract"], 
    prepare : {
        step1 : "Gather the ingredients.", 
        step2 : "To make the crust: Mix together cookie crumbs, melted butter, and sugar in a medium bowl. Press mixture into the bottom of a 9-inch springform pan.", 
        step3 : "To make the raspberry sauce: Combine raspberries, water, sugar, and cornstarch in a saucepan. Bring to a boil and continue boiling until sauce is thick, about 5 minutes. Strain through a mesh strainer to remove seeds. Preheat the oven to 325 degrees F (165 degrees C).", 
        step4 : "To make the cheesecake filling: Melt white chocolate chips with half-and-half in a metal bowl over a pan of simmering water; stir occasionally until smooth.", 
        step5 : "Mix together cream cheese and sugar in a large bowl until smooth. Beat in eggs one at a time. Blend in vanilla and melted white chocolate mixture. Pour 1/2 of the batter over crust.", 
        step6 : "Spoon 3 tablespoons raspberry sauce over batter. Pour remaining cheesecake batter on top. Spoon 3 tablespoons raspberry sauce over batter. Swirl batter with the tip of a knife to create a marbled effect.", 
        step7 : "Bake in the preheated oven until filling is set, 55 to 60 minutes. Cool cheesecake at room temperature, then cover with plastic wrap and refrigerate until thoroughly chilled, 8 hours to overnight.", 
        step8 : "Remove cheesecake from the pan and serve with remaining raspberry sauce."
    }
}

]; 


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



    imgCon.appendChild(img); 

    subCon.appendChild(imgCon); 
    subCon.appendChild(nameCon); 
    subCon.appendChild(ingredientsCon); 
    subCon.appendChild(btn); 

    mainCon.appendChild(subCon); 
}); 