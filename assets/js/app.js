
const cl = console.log;

const loginForm = document.getElementById('loginForm');
const emailControl = document.getElementById('email');
const passwordControl = document.getElementById('password');


function snackBar(msg, icon) {

    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000,
        showConfirmButton: false
    });
}


// Login API using Promise

function onLogin(credObj) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let success = (
                credObj.email == "aarti@gmail.com" &&
                credObj.password == "31200512"
            );

            if (success) {

                let res = {
                    msg: 'Login Successfully!!!',
                    token: 'JWT',
                    userRole: 'ADMIN'
                };

                resolve(res);

            } else {

                let err = {
                    msg: 'Invalid email or password.'
                };

                reject(err);
            }

        }, 900);

    });
}


// Login Form Submit

function onLoginSubmit(eve) {

    eve.preventDefault();

    let cred = {
        email: emailControl.value,
        password: passwordControl.value
    };

    onLogin(cred)

        .then(res => {

            loginForm.reset();

            cl(res);

            snackBar(res.msg, 'success');

            setTimeout(() => {
                redirectToDashboard();
            }, 1000);

        })

        .catch(err => {

            cl(err);

            snackBar(err.msg, 'error');

        });
}


// Redirect to Dashboard

function redirectToDashboard() {

    window.location.href = 'dashboard.html';

}


// Submit Event

loginForm.addEventListener("submit", onLoginSubmit);
