const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let name = PARAMS.get("cname");
    document.getElementById("greetings").innerText =`Hello, ${name}!`;
    
    let breadBought = PARAMS.get("bread");
    document.getElementById("bread").innerText =`You bought ${breadBought} bread.`;
    
    let cupsBought = PARAMS.get("cups");
    document.getElementById("cups").innerText =`You bought ${cupsBought} cups.`;

    let money = PARAMS.get("budget");
    document.getElementById("budget").innerText =`You have ${money}$.`;
    
    let cost = ((10)*breadBought) + ((15)*cupsBought);
    document.getElementById("cost").innerText =`Your purchase costs ${cost}$.`;

    

    if(money < cost){
        document.getElementById("result").innerText =`You don't have enough money to buy all the items.`;
    }
}