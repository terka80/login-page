var signupName = document.getElementById('signupName');
var signupEmail = document.getElementById('signupEmail');
var signupPassword = document.getElementById('signupPassword');
var signinEmail = document.getElementById('signinEmail');
var signinPassword = document.getElementById('signinPassword');

if (localStorage.getItem('listOfUsers') == null) {
    var listOfUsers = [];
} else {
    var listOfUsers = JSON.parse(localStorage.getItem('listOfUsers'));
}

function signup() {
    if (isEmpty()) {
        document.getElementById('exist').innerHTML = '<span class="text-danger m-3">All inputs are required</span>';
        return false;
    }

    // Check email format
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(signupEmail.value)) {
        document.getElementById('exist').innerHTML = '<span class="text-danger m-3">Invalid email format</span>';
        return false;
    }

    if (isEmailExist()) {
        document.getElementById('exist').innerHTML = '<span class="text-danger m-3">Email already exists</span>';
        return false;
    }

    var user = {
        name: signupName.value,
        email: signupEmail.value,
        password: signupPassword.value
    };
    listOfUsers.push(user);
    localStorage.setItem('listOfUsers', JSON.stringify(listOfUsers));
    document.getElementById('exist').innerHTML = '<span class="text-success m-3">Success</span>';
    
    signupName.value = '';
    signupEmail.value = '';
    signupPassword.value = '';
    return true;
}

function isEmpty() {
    return signupName.value == "" || signupEmail.value == "" || signupPassword.value == "";
}

function isEmailExist() {
    for (var i = 0; i < listOfUsers.length; i++) {
        if (signupEmail.value.toLowerCase() == listOfUsers[i].email.toLowerCase()) {
            return true; 
        }
    }
    return false;
}

function isLoginEmpty() {
    return signinEmail.value == "" || signinPassword.value == "";
}

var pathParts = location.pathname.split('/');
var baseURL = '';
for (var i = 0; i < pathParts.length - 1; i++) {
    baseURL += '/' + pathParts[i];
}

function login() {
    if (isLoginEmpty()) {
        document.getElementById('war').innerHTML = '<span class="text-danger m-3">All inputs are required</span>'; 
        return false;
    }

    var password = signinPassword.value;
    var email = signinEmail.value;
    var found = false; 

    for (var i = 0; i < listOfUsers.length; i++) {
        if (listOfUsers[i].email.toLowerCase() == email.toLowerCase() && listOfUsers[i].password === password) { // Exact match for password
            localStorage.setItem('sessionUsername', listOfUsers[i].name);
            found = true;
            if (baseURL == '/') {
                location.replace('https://' + location.hostname + './home.html');
            } else {
                location.replace(baseURL + '/home.html');
            }
            break;
        }
    }

    if (!found) {
        document.getElementById('war').innerHTML = '<span class="p-2 text-danger">Incorrect email or password</span>';
    }

    return found;
}

// Display welcome message if user is logged in
if (document.getElementById('username')) {
    var username = localStorage.getItem('sessionUsername');
    if (username) {
        document.getElementById('username').innerHTML = "Welcome " + username;
    }
}