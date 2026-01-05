// Book test drive form

const form = document.getElementById("testDriveForm");
const name = document.getElementById("name");
const mobile = document.getElementById("mobile");
const email = document.getElementById("email");
const state = document.getElementById("state");
const city = document.getElementById("city");

const namePattern = /^[A-Za-z ]{3,30}$/;
const mobilePattern = /^[6-9][0-9]{9}$/;
const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
const textPattern = /^[A-Za-z ]{2,25}$/;

function showError(input, msgBox, message) {
    input.style.border = "2px solid red";
    msgBox.innerText = message;
}

function showSuccess(input, msgBox) {
    input.style.border = "2px solid green";
    msgBox.innerText = "";
}

form.onsubmit = function (event) {
    event.preventDefault();

    let isFormValid = true;

    const nameError = name.parentElement.querySelector(".error-msg");
    const mobileError = mobile.parentElement.querySelector(".error-msg");
    const emailError = email.parentElement.querySelector(".error-msg");
    const stateError = state.parentElement.querySelector(".error-msg");
    const cityError = city.parentElement.querySelector(".error-msg");

    if (namePattern.test(name.value.trim()) === false) {
        showError(name, nameError, "Name must be 3–30 letters only");
        isFormValid = false;
    } else {
        showSuccess(name, nameError);
    }

    if (mobilePattern.test(mobile.value.trim()) === false) {
        showError(mobile, mobileError, "Mobile must be 10 digits");
        isFormValid = false;
    } else {
        showSuccess(mobile, mobileError);
    }

    if (emailPattern.test(email.value.trim()) === false) {
        showError(email, emailError, "Enter a valid email format");
        isFormValid = false;
    } else {
        showSuccess(email, emailError);
    }

    if (textPattern.test(state.value.trim()) === false) {
        showError(state, stateError, "Enter a valid state name");
        isFormValid = false;
    } else {
        showSuccess(state, stateError);
    }

    if (textPattern.test(city.value.trim()) === false) {
        showError(city, cityError, "Enter a valid city name");
        isFormValid = false;
    } else {
        showSuccess(city, cityError);
    }

    if (isFormValid === true) {
        const msg =
            "Test Drive Booking Details:\n\n" +
            "Name: " + name.value.trim() + "\n" +
            "Mobile: " + mobile.value.trim() + "\n" +
            "Email: " + email.value.trim() + "\n" +
            "State: " + state.value.trim() + "\n" +
            "City: " + city.value.trim();

        alert(msg);

        form.reset();

        name.style.border = "";
        mobile.style.border = "";
        email.style.border = "";
        state.style.border = "";
        city.style.border = "";
    }
};

// Contact form

document.getElementById('carForm').addEventListener('submit', function (e) {
    e.preventDefault(); 

    let isValid = true;
    const inputs = this.querySelectorAll('input, select, textarea');

    inputs.forEach((input) => {
        const errorDiv = input.nextElementSibling;
        let message = "";

        if (!input.value.trim()) {
            message = "This field is required.";
        }
        else if (input.id === 'mobile' && !/^\d{10}$/.test(input.value)) {
            message = "Please enter a valid 10-digit mobile number.";
        }
        else if (input.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
            message = "Please enter a valid email address.";
        }
        else if (input.id === 'pincode' && !/^\d{6}$/.test(input.value)) {
            message = "Please enter a valid 6-digit pincode.";
        }

        if (message) {
            errorDiv.innerText = message;
            input.classList.add('is-invalid');
            isValid = false;
        } else {
            errorDiv.innerText = "";
            input.classList.remove('is-invalid');
        }
    });

    if (isValid) {
        alert("Form submitted successfully!");
    }
});