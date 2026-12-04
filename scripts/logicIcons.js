function tooglePasswordView() {
    let eyeIcon = document.getElementById("eyeicon")
    let password = document.getElementById("password")
    
    eyeIcon.onclick = function () {
        
        if (password.type == "password") {
            password.type = "text"
            eyeIcon.src = "pictures/open-eye.png"
        } 
        else {
            password.type = "password"
            eyeIcon.src = "pictures/close-eye.png"
        }
    }
}

export { tooglePasswordView }