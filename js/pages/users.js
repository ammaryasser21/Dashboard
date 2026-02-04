// Generate random strong password
function generateStrongPassword(length = 12) {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '@$!%*?&';
    const allChars = uppercase + lowercase + numbers + symbols;

    // Ensure at least one of each required character type
    let password = [
        uppercase[Math.floor(Math.random() * uppercase.length)],
        lowercase[Math.floor(Math.random() * lowercase.length)],
        numbers[Math.floor(Math.random() * numbers.length)],
        symbols[Math.floor(Math.random() * symbols.length)]
    ];

    // Fill the rest randomly
    for (let i = password.length; i < length; i++) {
        password.push(allChars[Math.floor(Math.random() * allChars.length)]);
    }

    // Shuffle the password array
    password = password.sort(() => Math.random() - 0.5);

    return password.join('');
}

document.addEventListener('DOMContentLoaded', () => {
    initFormValidation('#userForm', 'user', (event) => {
        showYStatusPopup('تمت العملية بنجاح');
        toggleModal('userModal');
    });

    // Auto-generate password button
    const generateBtn = document.getElementById('generatePasswordBtn');
    const passwordInput = document.getElementById('userPass');

    if (generateBtn && passwordInput) {
        generateBtn.addEventListener('click', () => {
            const newPassword = generateStrongPassword();
            passwordInput.value = newPassword;
            passwordInput.type = 'text'; // Show the generated password

            // Optional: Copy to clipboard
            navigator.clipboard.writeText(newPassword).then(() => {
                console.log('Password copied to clipboard');
            }).catch(err => {
                console.error('Failed to copy password:', err);
            });
        });
    }
});