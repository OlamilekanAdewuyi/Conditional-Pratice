// 1
const convertAddress = () => {
    const answer = addressDisplay.value.toLowerCase();
    console.log(answer);
    showResult.innerHTML = answer
}

// 2
const removeExtraSpaces = () => {
    const clean = studentsEssay.value.trim()
    console.log(clean)
    extraSpaces.innerHTML = clean
}

// 3
const checkDiscount = () => {
    const items = Number(itemCount.value);

    if (items % 2 === 0) {
        discount.innerHTML = "You get a discount";
        console.log("Even number, Discount applied");
    } else {
        discount.innerHTML = "No discount.";
        console.log("Odd number, No discount");
    }
}

// 4
const checkTemperature = () => {
    const temp = Number(temperatureInput.value);

    if (temp < 19) {
        temperatureResult.innerHTML = "Cold";
        console.log("Temperature Category: Cold");
    } else if (temp >= 20 && temp <= 28) {
        temperatureResult.innerHTML = "Warm";
        console.log("Temperature Category: Warm");
    } else if (temp > 28) {
       temperatureResult.innerHTML = "Hot";
        console.log("Temperature Category: Hot");
    } else {
       temperatureResult.innerHTML = "Please enter a valid temperature.";
        console.log("Invalid Input");
    }
}

// 5
const checkBMI = () => {
    if(height.value == '' || weight.value == '') {

        bMI.innerHTML('Fill in the empty space(S)')
        console.log('Fill in the empty space(S)')
    } else {
        console.log(height.value, weight.value);
        const formula = Number(weight.value)/(Number(height.value)**2)
        console.log(formula);
        if(formula < 18.5) {
            bMI.innerHTML = "You are underweight, you need to eat more"
        } else if(formula >= 18.5 && formula <= 24.9) {
           bMI .innerHTML = "You are healthy, keep it up"
        } else if(formula >= 25 && formula <= 29.9) {
            bMI.innerHTML = "You are overweight, keep it down"
        } else if(formula >= 30) {
            bMI.innerHTML = "You are obese, visit an hospital ASAP"
        }
    }
}

// 6

// 7
const checkLuggage = () => {
    const weight = Number(luggageWeight.value);

    if (weight < 20) {
        showResultLuggage.innerHTML = "Underweight";
        console.log("Underweight");
    } else if (weight >= 20 && weight <= 30) {
        showResultLuggage.innerHTML = "Allowed";
        console.log("Allowed");
    } else if (weight > 30) {
        showResultLuggage.innerHTML = "Overweight";
        console.log("Overweight");
    } else {
        showResultLuggage.innerHTML = "Please enter a valid number (Kg)";
    }
}

// 8
const checkEmail = () => {
    const email = emailInput.value;
    const domain = "@oauife.edu.ng";

    if (email.endsWith(domain)) {
        showResultOAU.innerHTML = "Valid OAU Email";
        console.log(true);
    } else {
        showResultOAU.innerHTML = "Pleases, Use your OAU email address.";
        console.log(false);
    }
}

// 9
const checkGrade = () => {
        if (grade.value >= 70 && grade.value <= 100) {
            console.log("A (Excellence)");
           showResultGrading.innerHTML = "A (Excellence)"
        } else if (grade.value >= 60 && grade.value <= 69) {
            console.log("B (Very good)");
            showResultGrading.innerHTML = "B (Very good)"
        } else if (grade.value >= 50 && grade.value <=59 ) {
            console.log("C (Good)");
            showResultGrading.innerHTML = "C (Good)"
        } else if (grade.value >= 40 && grade.value <= 49) {
            console.log("D (Pass)"); 
            showResultGrading.innerHTML =  "D (Pass)" 
        } else if (grade.value >= 0 && grade.value <= 39) {
            console.log("F (Fail)");
            showResultGrading.innerHTML =  "F (Fail)"  
        }
    }

// 10
    const discountAmountCheck = () => {
    if (amount.value < 5000) {
        console.log("No discount. Final price = ₦" + amount.value);
        checkAmountDiscount.innerHTML = "No discount. Final price = ₦" + amount.value
    } else if (amount.value >= 5000 && amount.value <= 10000) {
        console.log("5% discount. Final price = ₦" + (amount.value - (amount.value * 0.05)));
        checkAmountDiscount.innerHTML = "5% discount. Final price = ₦" + (amount.value - (amount.value * 0.05))
    } else if (amount.value >= 10001 && amount.value <= 20000) {
        console.log("10% discount. Final price = ₦" + (amount.value - (amount.value * 0.10)));
        checkAmountDiscount.innerHTML = "10% discount. Final price = ₦" + (amount.value - (amount.value * 0.10))
    } else if (amount.value > 20000) {
        console.log("15% discount. Final price = ₦" + (amount.value - (amount.value * 0.15)));
        checkAmountDiscount.innerHTML = "15% discount. Final price = ₦" + (amount.value - (amount.value * 0.15))
    }
}

// 11
const checkJambEligibility = () => {
    const score = Number(studentScore.value);
    const course = courseChoice.value;

    if (course === "") {
        showResultJamb.innerHTML = "Please select a course.";
    } 
    else if (course === "Medicine" && score >= 280) {
        showResultJamb.innerHTML = "You're Eligible for Medicine";
    } 
    else if (course === "Engineering" && score >= 250) {
        showResultJamb.innerHTML = "You're Eligible for Engineering, Sciences and Arts";
    } 
    else if (course === "Sciences" && score >= 220) {
        showResultJamb.innerHTML = "You're Eligible for Sciences and Arts";
    } 
    else if (course === "Arts" && score >= 200) {
        showResultJamb.innerHTML = "You're Eligible for Arts";
    } 
    else {
        showResultJamb.innerHTML = "You're not eligible";
    }
}

// 12
const checkEligibility = () => {
    const year = Number(birthYear.value);
    const currentYear = 2025;
    const age = currentYear - year;

    if (year === 0 || year > currentYear) {
        showResultInec.innerHTML = "Please enter a valid birth year.";
    } 
    else if (age >= 18) {
        showResultInec.innerHTML = 'You are 18 years old. You are eligible to vote.';
        console.log("Eligible to vote");
    } 
    else {
        const yearsLeft = 18 - age;
        showResultInec.innerHTML = "You're below 18. Not eligible";
        console.log("Not eligible. 'yearsLeft'" )
    }
}