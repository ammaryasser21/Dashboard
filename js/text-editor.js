document.addEventListener('DOMContentLoaded', function () {
    initQuillEditors();
});

function initQuillEditors() {
    const editorContainers = document.querySelectorAll('.y-quill-editor');

    editorContainers.forEach(container => {
        const editorDiv = container.querySelector('[id$="-editor"]');
        const hiddenInput = container.querySelector('textarea[hidden]');

        if (!editorDiv) return;

        const toolbarOptions = [
            ['bold', 'italic', 'underline', 'strike'],
            ['blockquote'],
            [{ 'header': [1, 2, 3, false] }],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            [{ 'align': [] }]
        ];

        const quill = new Quill(editorDiv, {
            theme: 'snow',
            modules: {
                toolbar: toolbarOptions,
                history: {
                    delay: 1000,
                    maxStack: 50,
                    userOnly: true
                }
            },
            placeholder: 'أدخل الوصف هنا...',
        });

        if (hiddenInput) {
            quill.on('text-change', function () {
                hiddenInput.value = quill.root.innerHTML;
            });

            if (hiddenInput.value) {
                quill.root.innerHTML = hiddenInput.value;
            }
        }
    });
}
