async function userData(){
    let res=await fetch("http://localhost:3000/data")
    try {
        if(!res.ok){
            throw new Error("Something went wrong")
        }
        let data= await res.json()
        showData(data)
    } catch (error) {
        console.log(error.message)
    }

}

function showData(data){
    let container=document.getElementById("container")
    data.forEach(obj => {
        let items=document.createElement("div")
        items.innerHTML=`
        
        <h3>Name:${obj.name}</h3>
        <img src='${obj.image}'>
        
        
        `
        container.append(items)
    });
}


userData();