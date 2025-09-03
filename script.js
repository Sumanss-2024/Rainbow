let mode = document.querySelector(".Lights")
mode.onclick = () => {
    let colors = ['violet', 'indigo', 'blue', 'green', 'yellow', 'orange', 'red'];

    let vibgyor = document.querySelectorAll(".color");
    for(let i=0; i<7; i++){
        setTimeout(() => {
            vibgyor[i].style.display = 'block';
            console.log(vibgyor[i].textContent);
            vibgyor[i].style.backgroundColor = colors[i]  
         },i * 1000);   
    }   
}

