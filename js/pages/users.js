document.addEventListener('DOMContentLoaded', () => {
    initFormValidation('#userForm', 'user', (event) => {
        showYStatusPopup('تمت العملية بنجاح');
        toggleModal('userModal');
    });
});