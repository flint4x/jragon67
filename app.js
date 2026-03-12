let games=[]
let favorites=JSON.parse(localStorage.getItem("apolloFavs"))||[]

fetch("data/games.json")
.then(res=>res.json())
.then(data=>{
games=data
loadPage("home")
})

function renderGames(list){

let html='<div class="grid">'

list.forEach(g=>{
html+=`
<div class="card" onclick="playGame('${g.url}')">
<img src="${g.image}">
<p>${g.name}</p>
</div>
`
})

html+='</div>'

document.getElementById("page").innerHTML=html
}

function loadPage(page){

if(page==="home") renderGames(games)

if(page==="favorites")
renderGames(games.filter(g=>favorites.includes(g.name)))

if(page==="admin") showAdmin()

}

function playGame(url){

document.getElementById("player").classList.remove("hidden")

document.getElementById("gameFrame").src=url

}

function closePlayer(){

document.getElementById("player").classList.add("hidden")

document.getElementById("gameFrame").src=""

}

function randomGame(){

const g=games[Math.floor(Math.random()*games.length)]

playGame(g.url)

}

/* Search */

document.getElementById("search").addEventListener("input",e=>{

const v=e.target.value.toLowerCase()

renderGames(games.filter(g=>g.name.toLowerCase().includes(v)))

})

/* Admin panel */

function showAdmin(){

document.getElementById("page").innerHTML=`

<h2>Add Game</h2>

<input id="gname" placeholder="Game name"><br>
<input id="gimg" placeholder="Image URL"><br>
<input id="gurl" placeholder="Game URL"><br>

<button onclick="addGame()">Add</button>

`
}

function addGame(){

const name=document.getElementById("gname").value
const img=document.getElementById("gimg").value
const url=document.getElementById("gurl").value

games.push({
name:name,
image:img,
url:url
})

loadPage("home")

}