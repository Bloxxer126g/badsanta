function shuffle(array) {
  let currentIndex = array.length;

  while (currentIndex != 0) {

    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
}

peoples = []

let input = document.getElementById("input")
let add = document.getElementById("submit")

add.addEventListener("click", ev=>{
    peoples.push(input.value)
    shuffle(peoples)
    console.log(peoples)
})

let nametext = document.getElementById("name")
let nextbtn = document.getElementById("next")
let resetbtn = document.getElementById("reset")
let CC = 0

nextbtn.addEventListener("click", ev=>{
    nametext.innerHTML = peoples[CC]
    CC += 1
})

resetbtn.addEventListener("click", ev=>{
    CC = 0
    nextbtn.click()
})