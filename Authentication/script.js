
/* =========================
   PASSWORD VISIBILITY
========================= */

function togglePassword(inputId) {

    const input =
        document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";

    } else {

        input.type = "password";

    }
}


/* =========================
   SIGN UP
========================= */

const signupForm =
    document.getElementById("signupForm");

async function signing() {
    if (signupForm) {

    signupForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const firstName =
                document
                    .getElementById("firstName")
                    .value
                    .trim();

            const lastName =
                document
                    .getElementById("lastName")
                    .value
                    .trim();

            const email =
                document
                    .getElementById("signupEmail")
                    .value
                    .trim()
                    .toLowerCase();

            const userType =
                document
                    .getElementById("userType")
                    .value;

            const password =
                document
                    .getElementById("signupPassword")
                    .value;

            const confirmPassword =
                document
                    .getElementById("confirmPassword")
                    .value;

            const message =
                document.getElementById(
                    "signupMessage"
                );


            /* VALIDATING  USER DETAILTS*/

            /*validatin password*/
            if (password.length < 8) {

                showMessage(
                    message,
                    "Password must contain at least 8 characters.",
                    "error"
                );

                return;
            }
            if (password.length > 64) {
                showMessage(
                    message,
                    "Password must contain less than 64 characters.",
                    "error"
                );
                return;
            }
            if (!/[A-Z]/.test(password)) {
                showMessage(
                    message,
                    "Password must contain at least one Uppercase characters.",
                    "error"
                );
                return;
            }
            if (!/[a-z]/.test(password)) {
                showMessage(
                    message,
                    "Password must contain at least one lowercase characters.",
                    "error"
                );
                return;
            }
            if (!/[0-9]/.test(password)) {
                showMessage(
                    message,
                    "Password must contain at least a number characters.",
                    "error"
                );
                return;
            }
            if (!/[^A-Za-z0-9\s]/.test(password)) {
                showMessage(
                    message,
                    "Password must contain at least one special character haracters.",
                    "error"
                );
                return;
            }
            if (/(.)\1{4,}/.test(password)) {
                showMessage(
                    message,
                    "Don't repeat one character many times.",
                    "error"
                );
                return;
            }

            if (password !== confirmPassword) {
                showMessage(
                    message,
                    "Passwords do not match.",
                    "error"
                );
                return;
            }

            await fetch("http://localhost:5000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                name: firstName + " " + lastName,
                email: email,
                userType: userType,
                password: password,
                online: false,
                createdAt: new Date().toISOString()
                })
                });

            /* CREATE USER */

            const newUser = {

                id: Date.now(),

                firstName: firstName,

                lastName: lastName,

                name:
                    firstName +
                    " " +
                    lastName,

                email: email,

                userType: userType,

                password: password,

                online: true,

                createdAt:
                    new Date().toISOString()

            };

            showMessage(
                message,
                "Account created successfully! Redirecting...",
                "success"
            );


            setTimeout(() => {

                window.location.href =
                    "login.html";

            }, 1500);

        }
    );

    }
}


/* =========================
   LOGIN
========================= */

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        async function(event) {

            event.preventDefault();

            const email =
                document
                    .getElementById("email")
                    .value
                    .trim()
                    .toLowerCase();

            const password =
                document
                    .getElementById("password")
                    .value;

            const message =
                document.getElementById(
                    "loginMessage"
                );

            if (!email || !password) {
                showMessage(
                    message,
                    "Invalid email or password.",
                    "error"
                );
                return;
            }

            const userData = {
                email: email,
                password: password
            };

            try {
                const response = await fetch("/login" + email + "&password=" + password, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json"
                    }
                });

                if (!response.ok) {
                    showMessage(
                        message,
                        "Invalid email or password.",
                        "error"
                    );
                    return;
                }

                showMessage(
                    message,
                    "Login successful! Redirecting...",
                    "success"
                );

                setTimeout(() => {

                    window.location.href =
                        "home.html";

                }, 1000);

            } catch (error) {
                showMessage(
                    message,
                    "Unable to log in. Please try again.",
                    "error"
                );
            }
        }
    );
}

/* =========================
   MESSAGE
========================= */

function showMessage(
    element,
    text,
    type
) {
    element.textContent = text;

    element.className =
        "message " + type;
}


/* =========================
   FORGOT PASSWORD
========================= */

function forgotPassword() {
    alert(
        "Password recovery will be connected to the backend later."
    );
}