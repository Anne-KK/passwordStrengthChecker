/*
    # Rules:
        - 1. At least 8 characters
        - 2. At least one lowercase character
        - 3. At least one uppercase character 
        - 4. At least one special character ($,@, #)
        - 5. At least one number
        - 6. No easy passwords (user123, admin123, password123, test123, 12345)

        - Additional rules:
            - Should not contain name: check if: pwd.includes(name)
            - Should not contain email: check if: pwd.includes(email)
            - Should not be any of these simple passwords: 
                - user123
                - admin123
                - password123
                -make an array of it
    
    # Category (Score):
        - Strong
        - Moderate
        - Weak
    
    # Additional note:
        - fontawesome.com

*/



function validatePassword(password) {
    // Checking if password is empty or null (a guard clause)
    if (!password) {
        document.getElementById('invalid-pwd-alert').style.display = 'block'
        return
    }

    // Reset displays
    document.getElementById('strong').style.display = 'none'
    document.getElementById('moderate').style.display = 'none'
    document.getElementById('weak').style.display = 'none'

    let score = 0
    let hasLowerCaseChar = false
    let hasUpperCaseChar = false
    let hasSpecialChar= false
    let hasNumber = false
  
        // a. Iterate through each character of the password
        for (let i = 0; i < password.length; i++) {
            let char = password[i]
            if(char >='a' && char <= 'z') {
                hasLowerCaseChar =true
            }
            if (char >='A' && char <= 'Z') {
                hasUpperCaseChar =true
            }
            if (char>='0' && char <= '9') {
                hasNumber = true
            }
            if (char == '$' || char == '@' || char == '#' ) {
                hasSpecialChar = true
            }
        }

        // Check: 1. At least 8 characters
    if(password.length >= 8) {
        document.getElementById('length-check').innerText = '✅'
        document.getElementById('length-check-container').classList.add('list-group-item-success')
        score++
    } else {
        document.getElementById('length-check').innerText = '⚠️'
        document.getElementById('length-check-container').classList.add('list-group-item-danger')
    }

    /* Check: 2. & 3. & 5. At least one lowercase/ uppercase character. (method charAt(index): Returns the character at the spcified index) charCodeAt() ASCII code/ printable characters/ character codes
    65 - 90 we have all the uppercase characters
    97 -122 all the lowercase characters
    */

        // Check: 2. At least one lowercase character
        if(hasLowerCaseChar) {
            document.getElementById('lowercase-check').innerText = '✅'
            document.getElementById('lowercase-check-container').classList.add('listgroup-item-success')
            score++
        } else {
            document.getElementById('lowercase-check').innerText = '⚠️'
            document.getElementById('lowercase-check-container').classList.add('listgroup-item-danger')
        }

        // Check: 3. At least one uppercase character
        if(hasUpperCaseChar) {
            document.getElementById('uppercase-check').innerText = '✅'
            document.getElementById('uppercase-check-container').classList.add('listgroup-item-success') 
            score++
        } else {
            document.getElementById('uppercase-check').innerText = '⚠️'
            document.getElementById('uppercase-check-container').classList.add('listgroup-item-danger')

        }

         // Check: 4. At least one special character
         if(hasNumber) {
            document.getElementById('number-check').innerText = '✅'
            document.getElementById('number-check-container').classList.add('listgroup-item-success')
            score++
        } else {
            document.getElementById('number-check').innerText = '⚠️'
            document.getElementById('number-check-container').classList.add('listgroup-item-danger')
        }

        // Check: 5. At least one number
         if(hasSpecialChar) {
            document.getElementById('special-char-check').innerText = '✅'
            document.getElementById('special-check-container').classList.add('listgroup-item-success')
            score++
        } else {
            document.getElementById('special-char-check').innerText = '⚠️'
            document.getElementById('special-check-container').classList.add('listgroup-item-danger')
        }

        const easyPwds = ['user123', 'admin123', 'password123', 'test123', '12345']
        // Check 6: No easy passwords allowed
        if(!easyPwds.includes(password.toLowerCase())) {
            document.getElementById('no-easy-check').innerText = '✅'
            document.getElementById('no-easy-container').classList.add('listgroup-item-success')
            score++
        } else {
            document.getElementById('no-easy-check').innerText = '⚠️'
            document.getElementById('no-easy-container').classList.add('listgroup-item-danger')
        }
        
        
        // Finial badge
        if(score >= 6) {
            document.getElementById('strong').style.display = 'block'
        } else if (score > 4 && score < 6) {
            document.getElementById('moderate').style.display = 'block'
        } else {
            document.getElementById('weak').style.display = 'block'
        }

        

    // Check: 5. At lesast one number    
    // const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
    //     // a. Iterate through each character of the password
    //     let containsDigit = false
    //     for (let i = 0; i < password.length; i++) {
    //         console.log(password[i], digits.includes(password[i]))
    //         // b. Check whether the character is = any of the characters in digits
    //         if(digits.includes(password[i])){
    //             console.log("At least one number ✅")
    //             containsDigit = true
    //             break
    //         } 
    //     }
    //     if(! containsDigit) {
    //         console.log("At least one number ⚠️")
    //     }
    // Alternative:
        // if(!isNaN(Number(password[i])))
        
}

const inputPassword = prompt("Enter your password")
console.log(inputPassword)

validatePassword(inputPassword)

// validatePassword(input password)
//document.getElementById('length-check').innerText = '✅'



