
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

if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function(event) {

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


            /* PASSWORD LENGTH */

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

            const commonPasswords = [
            "Password123!",
            "Admin123!",
            "Qwerty123!"
            ];

            if (commonPasswords.includes(password)) {
                showMessage(
                    message,
                    "Password too predictable.",
                    "error"
                );
                return;
            }


            /* PASSWORD MATCH */

            if (password !== confirmPassword) {

                showMessage(
                    message,
                    "Passwords do not match.",
                    "error"
                );

                return;
            }


            /* GET USERS */

            let users =
                JSON.parse(
                    localStorage.getItem(
                        "linkingYouAccounts"
                    )
                ) || [];


            /* CHECK EMAIL */

            const existingUser =
                users.find(
                    user => user.email === email
                );

            if (existingUser) {

                showMessage(
                    message,
                    "An account with this email already exists.",
                    "error"
                );

                return;
            }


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


            users.push(newUser);


            localStorage.setItem(
                "linkingYouAccounts",
                JSON.stringify(users)
            );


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


/* =========================
   LOGIN
========================= */

const loginForm =
    document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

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


            const users =
                JSON.parse(
                    localStorage.getItem(
                        "linkingYouAccounts"
                    )
                ) || [];


            const user =
                users.find(
                    account =>
                        account.email === email &&
                        account.password === password
                );


            if (!user) {

                showMessage(
                    message,
                    "Incorrect email or password.",
                    "error"
                );

                return;
            }


            /* SAVE CURRENT USER */

            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );


            showMessage(
                message,
                "Login successful! Redirecting...",
                "success"
            );


            /*
                Change this to your actual
                chat page later.
            */

            setTimeout(() => {

                window.location.href =
                    "crud.html";

            }, 1000);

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