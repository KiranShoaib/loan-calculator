let selectVendor = document.querySelector("#vendor");
let selectCar = document.querySelector("#cars");
let selectResidualValue = document.querySelector("#residualvalue");
let selectTenure = document.querySelector("#tenure");
let selectDeposit = document.querySelector("#deposit");
let depositOptions = document.querySelectorAll("#deposit option.hidden");
let carName = document.querySelector("#carname");
let VehiclePrice = document.querySelector("#price");   
let residualResult = document.querySelector("#residualresult") ;
let securityDeposit = document.querySelector("#securitydeposit");
let total = document.querySelector("#upfront");
let totalMonths = document.querySelector("#months");
let rentPerMonth = document.querySelector("#rentpermonth");
let form = document.querySelector("#formsection");
let result = document.querySelector("#resultsection");
let redoBtn = document.querySelector("#redobtn");

let hyundaiNishatMotors = [
    {
        id: 1,
        name: "Elantra 2.0 GLS",
        price: 5600000
        
    },
    {
        id: 2,
        name: "Sonata 2.5" ,
        price: 11545000
        
    },
    {
        id: 3,
        name:"Tucson GLS Sport" ,
        price: 7020000
        
    },
]

let masterMotors = [
    {
        id: 1,
        name: "Alsvin Lumiere Black Edition",
        price: 4999000
        
    },
    {
        id: 2,
        name: "Karvaan Plus 1.2MPFI" ,
        price: 3249000
        
    },
    {
        id: 3,
        name:"Oshan X7 Comfort" ,
        price:  8474000
        
    },
]
let kiaLuckyMotorsPakistan = [
    {
        id: 1,
        name: "Picanto AT",
        price: 4090000
        
    },
    {
        id: 2,
        name:"Sorento 3.5 FWD",
        price: 13899000
        
    },
    {
        id: 3,
        name:"Sportage FWD" ,
        price: 6300000
        
    },
]

selectVendor.addEventListener("change", function() {
    
    let selectedVendor = selectVendor.value;
    
    selectCar.innerHTML = `<option>Select Car</option>`;
    selectResidualValue.classList.add("hidden");
    for(let i = 0; i < depositOptions.length; i++){
        depositOptions[i].classList.add("hidden");
    }

    selectDeposit.value = "deposited";
        
    
    if(selectedVendor === "nishatmotor") {
        selectCar.classList.remove("hidden");
        for(let i = 0; i < hyundaiNishatMotors.length; i++){
            selectCar.innerHTML += `<option>${hyundaiNishatMotors[i].name}</option>`;
        }
    } else if (selectedVendor === "mastermotor"){
        selectCar.classList.remove("hidden");
        for(let i = 0; i < masterMotors.length; i++){
            selectCar.innerHTML += `<option>${masterMotors[i].name}</option>`
        }
    } else if (selectedVendor === "luckymotor"){
        selectCar.classList.remove("hidden");
        for(let i = 0; i < kiaLuckyMotorsPakistan.length; i++){
            selectCar.innerHTML += `<option>${kiaLuckyMotorsPakistan[i].name}</option>`
        }
    } else {
        selectCar.classList.add("hidden");
        selectCar.innerHTML = `<option>Select Car</option>`;
    }
    
});

selectCar.addEventListener("change", ()=> {
    
    let selectedCar = selectCar.value;

    if(selectedCar !== "selectcar") {
        selectResidualValue.classList.remove("hidden");
        for(let i = 0; i < depositOptions.length; i++){
            depositOptions[i].classList.remove("hidden");

        }    
    } 
});

let formElement = document.querySelector("form");

formElement.addEventListener("submit", function(e){
    e.preventDefault();

    let selectedCar = selectCar.value;

    carName.innerText = selectedCar;

     let carPrice = null;

    for(let i = 0; i < hyundaiNishatMotors.length; i++){
        if(hyundaiNishatMotors[i].name === selectedCar){
            carPrice = hyundaiNishatMotors[i].price;
            break;
        }
    }

    for(let i = 0; i < masterMotors.length; i++){
        if(masterMotors[i].name === selectedCar){
            carPrice = masterMotors[i].price;
            break;
        }
    }

    for(let i = 0; i < kiaLuckyMotorsPakistan.length; i++){
        if(kiaLuckyMotorsPakistan[i].name === selectedCar){
            carPrice = kiaLuckyMotorsPakistan[i].price;
            break;
        }
    }

    VehiclePrice.innerText = `Rs. ${carPrice}`;

    let selectedResidualValue = selectResidualValue.value;

    residualResult.innerText = `${selectedResidualValue}%`;

    let selectedDeposit = selectDeposit.value;
    let price = Number(carPrice);
    let percent = Number(selectedDeposit);

    let depositAmount = price * percent / 100;

    securityDeposit.innerText = `Rs. ${depositAmount}(${percent}%)`;

    
    let totalUpfront = depositAmount + 3100;
    
    total.innerText = `Rs. ${totalUpfront}`;
    
    let selectedTenure = selectTenure.value;
    let tenureInYears = Number(selectedTenure);
    let months = tenureInYears * 12;
    
    totalMonths.innerText =`${months}`;

    let residualAmount = price * Number(selectedResidualValue) / 100;
    let leaseAmount = price - residualAmount;
    let rent = leaseAmount / months;

    rentPerMonth.innerText = `Rs. ${Math.round(rent)}`;

    
    let hasError = false;


    if (selectVendor.value === "selectvendor") {
        selectVendor.classList.add("border", "border-red-900", "bg-red-300");
        selectVendor.classList.remove("border-stone-200", "bg-stone-200");
        hasError = true;
    } else {
        selectVendor.classList.remove("border-red-900", "bg-red-300");
        selectVendor.classList.add("border-stone-200", "bg-stone-200");
    }


    if (selectCar.value === "selectcar") {
        selectCar.classList.add("border", "border-red-800", "bg-red-300");
        selectCar.classList.remove("border-stone-200", "bg-stone-200");
        hasError = true;
    } else {
        selectCar.classList.remove("border-red-800", "bg-red-300");
        selectCar.classList.add("border-stone-200", "bg-stone-200");
    }

    if (selectTenure.value === "tenured") {
        selectTenure.classList.add("border", "border-red-800", "bg-red-300");
        selectTenure.classList.remove("border-stone-200", "bg-stone-200");
        hasError = true;
    } else {
        selectTenure.classList.remove("border-red-800", "bg-red-300");
        selectTenure.classList.add("border-stone-200", "bg-stone-200");
    }


    if (selectDeposit.value === "deposited") {
        selectDeposit.classList.add("border", "border-red-800", "bg-red-300");
        selectDeposit.classList.remove("border-stone-200", "bg-stone-200");
        hasError = true;
    } else {
        selectDeposit.classList.remove("border-red-800", "bg-red-300");
        selectDeposit.classList.add("border-stone-200", "bg-stone-200");
    }

    if (selectResidualValue.value === "residual") {
        selectResidualValue.classList.add("border", "border-red-800", "bg-red-300");
        selectResidualValue.classList.remove("border-stone-200", "bg-stone-200");
        hasError = true;
    } else {
        selectResidualValue.classList.remove("border-red-800", "bg-red-300");
        selectResidualValue.classList.add("border-stone-200", "bg-stone-200");
    }

    if (!hasError) {
        form.classList.add("hidden");
        result.classList.remove("hidden");
    }

});

redoBtn.addEventListener("click", function() {
    form.classList.remove("hidden");
    result.classList.add("hidden");
});