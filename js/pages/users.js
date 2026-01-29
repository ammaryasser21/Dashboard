document.addEventListener('DOMContentLoaded', () => {
    const rules = [
        {
            selector: '#userName',
            rules: [validationRules.required, validationRules.minLength(3)]
        },
        {
            selector: '#userEmail',
            rules: [validationRules.required, validationRules.email]
        },
        {
            selector: '#userPass',
            rules: [validationRules.required, validationRules.minLength(6)]
        }
    ];

    initFormValidation('#userForm', rules, (event) => {
        showYStatusPopup('تمت إضافة المستخدم بنجاح');
        toggleModal('userModal');
    });
});
