function openTab(tabName) {
    const contents = document.querySelectorAll('.white-card');
    contents.forEach(content => content.classList.remove('active'));

    const buttons = document.querySelectorAll('.y-tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    document.getElementById(tabName).classList.add('active');
    const btnTextMap = {
        'orders': 'الطلبات',
        'customers': 'العملاء',
        'inventory': 'المخزون'
    };

    buttons.forEach(btn => {
        if (btn.innerText.includes(btnTextMap[tabName])) {
            btn.classList.add('active');
        }
    });
}
