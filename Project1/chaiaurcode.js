let body = document.querySelector('body')
// let grey = document.getElementById('grey')
// let white = document.getElementById('white')
// let blue = document.getElementById('blue')
// let yellow = document.getElementById('yellow')

// grey.onclick = (()=>{
//     body.style.backgroundColor='grey'
// })

// white.onclick = (()=>{
//     body.style.backgroundColor='white'
// })

// blue.onclick = (()=>{
//     body.style.backgroundColor='blue'
// })

// yellow.onclick = (()=>{
//     body.style.backgroundColor='yellow'
// })

// const buttons = document.querySelectorAll('.button')
// buttons.forEach((button)=>{
//     button.onclick = (()=>{
//         body.style.backgroundColor=button.getAttribute('id')
//     })
// })

const buttons = document.querySelectorAll('.button')
buttons.forEach((button)=>{
    button.addEventListener('click',()=>{
        body.style.backgroundColor=button.getAttribute('id')
    })
})