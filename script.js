//TICK design spec to be followed https://www.figma.com/design/cqtGul0V8RFXY4vTcIv1Kc/Unit-Conversion?node-id=0-1&p=f&t=BHLFLQ6vORSB3jIl-0
//numbers to be rounded upto 3 decimal places
//single input box used 
//length <--> metre/feet
//volume <--> litre/gallon
//mass <--> kilogram/pounds

const lenEl = document.getElementById("length-el")
const volEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")
const convertBtn = document.getElementById("Convert")
const inputEl = document.getElementById("input-el")



convertBtn.addEventListener("click", function(){
    let value = inputEl.value

    let lengthObj = length(value)
    let volumeObj = volume(value)
    let massObj   = mass(value) 

    lenEl.textContent = `${value} meters = ${lengthObj.feet} feet | ${value} feet = ${lengthObj.metre} meters`
    volEl.textContent = `${value} litres = ${volumeObj.gallons} gallons | ${value} gallons = ${volumeObj.litres} litres`
    massEl.textContent = `${value} kilos = ${massObj.pounds} pounds | ${value} pounds = ${massObj.kilograms} kilos`

})

function length(val) {
    let feet = (val * 3.28084).toFixed(3);
    let metre = (val / 3.28084).toFixed(3);
    let LenValue = {
        metre: metre,
        feet: feet
    };
    return LenValue;
}

function volume(val) {
    let gallons = (val * 0.264172).toFixed(3);
    let litres = (val / 0.264172).toFixed(3);
    let VolValue = {
        litres: litres,
        gallons: gallons
    };
    return VolValue;
}

function mass(val) {
    let pounds = (val * 2.20462).toFixed(3);
    let kilograms = (val / 2.20462).toFixed(3);
    let MassValue = {
        kilograms: kilograms,
        pounds: pounds
    };
    return MassValue;
}
