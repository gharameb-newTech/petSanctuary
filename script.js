
const library=document.getElementById("library");
const adoptbtn=document.getElementById("adopt");
const form=document.getElementById("form");
const submitbtn=document.getElementById("submit");

adoptbtn.addEventListener("click",function(){
    form.style.display="inline";
})

async function getPets() {

    try{
        let res = await fetch("https://69b2fa47e224ec066bdb2d5f.mockapi.io/MagicalPets");
        let data = await res.json();
        library.innerHTML="";
        data.forEach(pet => render(pet));
    }
    catch(err){console.log("error fetching data")}
    
}

function render(pet) {
    const div = document.createElement("div");
    div.classList.add("pet-card");
    div.innerHTML=`
            <h2>${pet.name}</h2>
            <p><strong>Type:</strong> <span id="type">${pet.type}</span></p>
            <p><strong>Color:</strong> <span id="color">${pet.color}</span></p>
            <p>${pet.description}</p>
            <button class="release">Release</button>`;
    
    const release=div.querySelector(".release");
    release.addEventListener("click",async function(){

        try{
            await fetch(`https://69b2fa47e224ec066bdb2d5f.mockapi.io/MagicalPets/${pet.id}`, {
                    method: "DELETE"
                });
                div.remove(); // حذف من الشاشة فوراً
        }
        catch(err){console.log(err)}

    })
    library.appendChild(div);

}

submitbtn.addEventListener("click", async(e)=>{
    e.preventDefault();
    const name = document.getElementById("name").value ;
    const type = document.getElementById("type").value ;
    const color = document.getElementById("color").value;
    const des = document.getElementById("des").value;
    if (name === "" || type === "" || color === "" || des === "") {
        console.log("all should be filled")
        return; 
    }
    try{
        const response=await fetch("https://69b2fa47e224ec066bdb2d5f.mockapi.io/MagicalPets",{
            method:"POST" , headers:{"Content-Type": "application/json"},
            body:JSON.stringify({name,type,color,description:des})
        });
        if(response.ok){
            const newPet=await response.json();
            render(newPet);
            form.reset();
            form.style.display="none";
        }
    }
    catch(err){
        console.log("error adding pet , try again")
    }

})

getPets();