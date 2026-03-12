let password = "pass12345";

if(password.length > 8 && /\d/.test(password)){
    console.log("Strong Password");
} else {
    console.log("Weak Password");
}