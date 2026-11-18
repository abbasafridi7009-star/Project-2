let show = document.getElementById("show")

let search=document.getElementById("search")

show.innerHTML= "<h1>search for recipe</h1>"
const getdata= async()=>{

    let query = search.value 

    show.innerHTML="serching"

    let responce = await fetch (`https://themealdb.com/api/json/v1/1/search.php?s=`$[query]) 
        let data = await responce.json()
    
    show.innerHTML=""
    console.log(data.meals);

    
data.meals.forEach((item)=>{
    let box = document. createElement("div")

    show .innerHTML+=`
    <h1>${item.strMeal}</h1>
    <p>${item.strInstruction}</p>
    <img src=${item.strmealThumb}>`
    
})
    

}
