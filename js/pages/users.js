document.addEventListener('DOMContentLoaded', () => {
    // المخطط 'user' موجود بالفعل في validation.js
    initFormValidation('#userForm', 'user', (event) => {
        showYStatusPopup('تمت العملية بنجاح');
        toggleModal('userModal'); // إغلاق المودال
    });
});