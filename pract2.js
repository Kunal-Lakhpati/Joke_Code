// async function getRandomJoke()
// {
//     const res= await fetch('https://official-joke-api.appspot.com/random_joke')
//     const json_result=await res.json();
//     console.log(json_result);


// let setupSpan = document.getElementById("getset");
// let punchSpan = document.getElementById("getpunch");

// getSet.innerHTML=json_result.setup;
// getpunch.innerHTML=json_result.punchLine;
// }
// getRandomJoke()

const setupSpan = document.getElementById("getset");
const punchSpan = document.getElementById("getpunch");

fetch('https://official-joke-api.appspot.com/random_joke')
  .then(response => response.json())
  .then(data => {
    setupSpan.textContent = data.setup;
    punchSpan.textContent = data.punchline;

  })
