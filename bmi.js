// lets code

function calculateBMI() {
  // =================== tost===============
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  // ==========================================
  const weight = parseFloat(document.getElementById('weight').value);
  const height = parseFloat(document.getElementById('height').value);
  const result = document.getElementById('result');

  if (!weight || !height || weight <= 0 || height <= 0) {
    toast.classList.add('toast');
    toast.innerText = '!😵 Enter a valid Input';
    toast.classList.add('toast');
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 10);
    // Hide and remove after 3 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      // Optional: remove element from DOM after transition
      setTimeout(() => {
        container.removeChild(toast);
      }, 500);
    }, 3000);

    result.classList.remove('shows');
    return;
  }

  const BMI = weight / (height * height).toFixed(1);
  const bmiValue = document.getElementById('bmiValue');
  const icon = document.getElementById('icon');
  const bmiCategory = document.getElementById('bmiCategory');
  const bmiMessage = document.getElementById('bmiMessage');

  bmiValue.textContent = BMI.toFixed(1);

  let catagory, messege, emoji;

  if (BMI < 18.5) {
    messege = 'You need to consultant';
    catagory = 'You are underweight';
    emoji = '😷';
  } else if (BMI >= 18.5 && BMI <= 24.9) {
    messege = 'you can relax';
    catagory = 'You are normal';
    emoji = '👌';
  } else if (BMI >= 25 && BMI <= 29.9) {
    messege = 'Go to consultant';
    catagory = 'You are overweight';
    emoji = '🤦‍♂️';
  } else {
    messege = 'Go to gym at tomorrow';
    catagory = 'obese';
  }

  icon.textContent = emoji;
  bmiCategory.textContent = catagory;
  bmiMessage.textContent = messege;

  result.classList.add('shows');
}
