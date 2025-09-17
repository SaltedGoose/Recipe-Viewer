$(document).ready(function() {
    const dataTag = $("#server-data");
    const recipes = JSON.parse(dataTag.text());

    const starters = recipes.starters;
    const mains = recipes.mains;
    const desserts = recipes.desserts;

    const recipeDict = {
        "starters" : starters,
        "mains" : mains,
        "desserts" : desserts
    };

    function renderCard (card, recipe, type){
        console.log(recipe);
        console.log(type);
        const cardImg = $(`#${card} img`);
        const cardTitle = $(`#${card} .card-title`);
        const cardDescription = $(`#${card} .card-text`);
        const cardLink = $(`#${card} a`);

        cardTitle.text(recipe.name);

        cardDescription.text(recipe.description);

        cardImg.attr("src", `images/${type} images/${recipe.image}`);
        cardImg.attr("alt", recipe.image.split(".")[0]);

        cardLink.attr("href", `/show-recipe/${type}/${recipe.name}`)
    }

    function getCardData(type){
        const cardTitle = $(`#${type}-card .card-title`).text();
        const index = recipeDict[`${type}`].findIndex(recipe => recipe.name === cardTitle);
        return index;
    }

    $('.previous').on("click", function(){
        const type = $(this).data("type");
        const index = getCardData(type);
        if((index - 1) < 0){
            const endIndex = recipeDict[type].length - 1;
            renderCard(`${type}-card`, recipeDict[type][endIndex], type);
        }else{
            const newRecipe = recipeDict[`${type}`][index - 1];
            renderCard(`${type}-card`, newRecipe, type);
        }
    })

    $('.forward').on("click", function(){
        const type = $(this).data("type");
        const index = getCardData(type);
        const endIndex = recipeDict[`${type}`].length - 1;
        if((index + 1) > endIndex){
            renderCard(`${type}-card`, recipeDict[type][0], type);
        }else{
            const newRecipe = recipeDict[type][index + 1];
            renderCard(`${type}-card`, newRecipe, type);
        }
    })

    renderCard("starters-card", starters[0], "starters");
    renderCard("mains-card", mains[0], "mains");
    renderCard("desserts-card", desserts[0], "desserts");
});