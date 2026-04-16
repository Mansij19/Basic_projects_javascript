const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const height = parseFloat(document.querySelector('#height').value);
    const weight = parseFloat(document.querySelector('#weight').value);
    const results = document.querySelector('#results');

    let bmi; 

    if (height === '' || height <= 0 || isNaN(height)) {
        results.innerHTML = "Please give a valid height";
    } 
    else if (weight === '' || weight <= 0 || isNaN(weight)) {
        results.innerHTML = "Please give a valid weight";
    } 
    else {
        bmi = (weight / ((height * height) / 10000)).toFixed(2);

        results.innerHTML = `<span>${bmi}</span>`;

        
        if (bmi < 18.6) {
            results.innerHTML += " Underweight";
        } 
        else if (bmi >= 18.6 && bmi < 25) {
            results.innerHTML += " Normal";
        } 
        else {
            results.innerHTML += " Overweight";
        }
    }
});