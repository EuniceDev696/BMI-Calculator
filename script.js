function calculateBmi() {
    //variables
    let patientName = document.getElementById("Pname").value;
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;
    //Formula for BMI weight/height*height
    let squareHeight  = height ** 2
    let BMI = weight / squareHeight
    let bmiRounded = BMI.toFixed(2);
    const isUnderweight = BMI < 18.5
    const isNormalweight = BMI >= 18.5 && BMI < 25
    const isOverweight = BMI >= 25
    const ishighRisk = BMI = isOverweight || weight > 90

    if(isUnderweight) {
        console.log(patientName)
        console.log("Your BMI is:", bmiRounded)
        console.log("Underweight:", isUnderweight)
    }
    else if(isNormalweight) {
        console.log(patientName)
        console.log("Your BMI is:", bmiRounded)
        console.log("Normal weight:", isNormalweight)
    }
    else{
        console.log(patientName)
        console.log("Your BMI is:", bmiRounded)
        console.log("Over weight:", isOverweight)
        console.log("High Risk Alert:", ishighRisk)
        alert("High Risk. Seek medical advice for guidance")
    }
    if(isUnderweight ){
    document.getElementById("result").innerHTML = 
    `
    <div class ="resultstatusuw">
        <p> TEST RESULT</p>
        <h5> Patient Name: ${patientName}</h5>
        <h5> Your BMI is: ${bmiRounded}</h5>
        <h5>Your BMI is below the healthy range, Consider ealthy weight gain</h5>
    </div>
    `
    }
    if(isNormalweight ){
    document.getElementById("result").innerHTML = 
    `
    <div class ="resultstatusnw">
        <p> TEST RESULT</p>
        <h5> Patient Name: ${patientName}</h5>
        <h5> Your BMI is: ${bmiRounded}</h5>
        <h5> Great! Your BMI is within the healthy range, Keep it up</h5>
    </div>
    `
    }
    if(isOverweight){
    document.getElementById("result").innerHTML = 
    `
    <div class ="resultstatusow">
        <p> TEST RESULT</p>
        <h5> Patient Name: ${patientName}</h5>
        <h5> Your BMI is: ${bmiRounded}</h5>
        <h5>You are OVERWEIGHT. Try healthy lifestyle changes</h5>
    </div>
    `
    }

}