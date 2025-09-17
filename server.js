import express from "express"
import fs from 'fs';
import { type } from "os";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"));

let recipes = {};

function getRecipes(){
    const startersData = fs.readFileSync("./recipes/starters.json");
    const starters = JSON.parse(startersData)["recipes"];

    const mainsData = fs.readFileSync("./recipes/mains.json");
    const mains = JSON.parse(mainsData)["recipes"];

    const dessertsData = fs.readFileSync("./recipes/desserts.json");
    const desserts = JSON.parse(dessertsData)["recipes"];

    recipes = {"starters" : starters, "mains" : mains, "desserts" : desserts};
}

function findRecipe(recipeName, recipes){
    let types = ["starters", "mains", "desserts"];
    for(let x = 0; x < types.length; x++){
        let recipe = recipes[types[x]].find(recipe => recipe.name.toLowerCase() === recipeName.toLowerCase());
        if(recipe){
            return {"recipe" : recipe, "type" : types[x]};
        } 
    }
}

app.get("/", (req, res) =>{
    getRecipes();
    res.render("index.ejs", {recipes : recipes});
})

app.get("/search-recipe", (req, res) =>{
    const recipeName = req.query.recipeName;

    const result = findRecipe(recipeName, recipes);
    res.render("recipe-view.ejs", {recipe: result.recipe, type:result.type})
})

app.get("/show-recipe/:type/:name", (req, res) =>{
    const recipeType = req.params.type;
    const recipeName = req.params.name;

    const selectedRecipe = recipes[recipeType].find(recipe => recipe.name === recipeName);
    res.render("recipe-view.ejs", {recipe: selectedRecipe, type:recipeType})
});

app.listen(port,()=>{
    console.log(`Server running on port: ${port}`);
})