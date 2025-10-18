// Redirect to Dashboard after successful login/signup
function redirectToDashboard() {
    window.location.href = "login-pages/dashboard.html"; // Redirect to your dashboard page
}

// Toggle between Sign In and Sign Up forms
const signUpButton = document.getElementById('signUpButton');
const signInButton = document.getElementById('signInButton');
const signInForm = document.getElementById('signIn');
const signUpForm = document.getElementById('signup');

signUpButton.addEventListener('click', function () {
    console.log("Sign Up button clicked");
    signInForm.style.display = "none";
    signUpForm.style.display = "block";
});

signInButton.addEventListener('click', function () {
    console.log("Sign In button clicked");
    signInForm.style.display = "block";
    signUpForm.style.display = "none";
});

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAblQIcqTbYBuqHhWcIpLzTLAQ22EYT1fo",
    authDomain: "currency-converter-cascade.firebaseapp.com",
    projectId: "currency-converter-cascade",
    storageBucket: "currency-converter-cascade.appspot.com",
    messagingSenderId: "378823151951",
    appId: "1:378823151951:web:a97c27c7eca487e40b3aa2",
    measurementId: "G-DVNZPM77CS"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// Google Login Function
function googleLogin() {
    const provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider)
        .then((result) => {
            const user = result.user;
            console.log(`Google Login Successful: ${user.email}`);

            // Generate a 6-digit OTP
            const otp = Math.floor(100000 + Math.random() * 900000);
            console.log(`Generated OTP: ${otp}`);

            // Send OTP to user's email
            sendOtpToEmail(user.email, otp);

            // Prompt user to enter OTP
            const userOtp = prompt("Enter the 6-digit OTP sent to your email:");

            // Verify OTP
            if (parseInt(userOtp) === otp) {
                alert("OTP verified successfully!");
                redirectToDashboard(); // Redirect to dashboard.html
            } else {
                alert("Invalid OTP. Please try again.");
                auth.signOut(); // Sign out the user if OTP verification fails
            }
        })
        .catch((error) => {
            console.error("Google Login Error:", error.message);
            alert("Failed to log in with Google. Please try again.");
        });
}

// Add Event Listeners for Google Login Buttons
document.querySelectorAll('.fab.fa-google').forEach((googleButton) => {
    googleButton.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default button behavior
        googleLogin(); // Call the Google login function
    });
});

// Function to send OTP to email
function sendOtpToEmail(email, otp) {
    // Use a custom email service like SendGrid or Nodemailer
    console.log(`Sending OTP ${otp} to email: ${email}`);
    alert(`For demonstration purposes, the OTP is: ${otp}`);
    // Replace this with your actual email-sending logic
}

// Add Event Listener for Sign Up Form Submission
document.getElementById('submitSignUp').addEventListener('click', (event) => {
    event.preventDefault(); // Prevent default form submission
    alert("Sign Up successful!");
    redirectToDashboard(); // Redirect to dashboard.html after signup
});

// Add Event Listener for Sign In Form Submission
document.getElementById('submitSignIn').addEventListener('click', (event) => {
    event.preventDefault(); // Prevent default form submission
    alert("Sign In successful!");
    redirectToDashboard(); // Redirect to dashboard.html after login
});