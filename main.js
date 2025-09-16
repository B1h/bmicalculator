function calculateBMI(){
    let gender = document.getElementById("gender").value
    console.log(gender);
    let age = document.getElementById("age").value
    console.log(age);
    let height = document.getElementById("height").value
    console.log(height);
    let weight = document.getElementById("weight").value
    console.log(weight);
    let result = document.getElementById("result");


    if(isNaN(age) || isNaN(height) || isNaN(weight) || age<=0 || height<=0 || weight<=0){
        result.innerHTML ="please enter valid numeric values greater than zero";
        result.style.color ="red";
        return;
    }
    let heightInMeters = height/100;
    let bmi = (weight/(heightInMeters*heightInMeters)).toFixed(1)
    let category = "";
    let color ="";
    if(bmi<18.5){
        category ="underweight";
    }else  if(bmi>=18.5 && bmi<25){
        category="Normal";
    }else if(bmi>=25 && bmi<30){
        category="Overweight";
    }else{
        category="obese";}
    
    result.innerHTML =`Gender:${gender.charAt(0).toUpperCase()+gender.slice(1)} <br>
    Age:${age}  <br>
    Height:${height} <br>
    Weight:${weight} <br>
    BMI:<strong>${bmi}</strong> <br>
    Result: <span style="color:blue">${category}</span>`;
}


