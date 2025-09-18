const array = [
      { img: "https://cdn.pixabay.com/photo/2024/09/16/06/26/hamburger-9050530_1280.png", text: "Burger", button: "BuyNow" },
      { img: "https://cdn.pixabay.com/photo/2024/08/04/00/36/ai-generated-8943359_1280.jpg", text: "Pizza", button: "BuyNow" },
      { img: "https://cdn.pixabay.com/photo/2023/03/31/18/10/pasta-7890670_960_720.jpg", text: "Noodels", button: "BuyNow" },
      { img: "https://cdn.pixabay.com/photo/2024/02/14/06/41/healthy-8572451_960_720.png", text: "Rice", button: "BuyNow" },
      { img: "https://cdn.pixabay.com/photo/2024/04/12/07/44/ai-generated-8691314_640.jpg", text: "Lemon tea", button: "BuyNow" },
      { img: "https://cdn.pixabay.com/photo/2024/06/14/09/10/milkshake-8829313_1280.jpg", text: "Milkshake", button: "BuyNow" }
    ];



let heading=document.querySelector("body")

let title=document.createElement("h1")
title.className="h1"
title.innerText="Food's , Juice and Tea "

heading.prepend(title)
let container=document.querySelector(".maincontainer")



let foods=array.map((i)=>{
    let card=document.createElement("div")
    card.className="card"
    
    let image=document.createElement("img")
    image.src=i.img
    let text=document.createElement("h3")
    text.innerText=i.text

    let button=document.createElement("button")
    button.innerText= i.button


    container.append(card)
    card.append(image)
    card.append(text)
    card.append(button)

    
})



