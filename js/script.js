function road(){

}
let fuel = () => {
    let fuelamount = document.getElementById("amount").value
    console.log(fuelamount);

    if (fuelamount <10){
        window.alert("chaamatet sawvavi")
    }
    else if(fuelamount <10 && fuelamount >15){
        document.getElementById("gori").style.backgroundColor = "#00ff40"
        document.getElementById("car").style.left = "450px"
    }
}
