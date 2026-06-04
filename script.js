const messageBoardForm = document.getElementById('messageBoardForm');
const fullNameInput = document.getElementById('fullName');
const messageInput = document.getElementById('message');
const messageContainer = document.getElementById('messagesContainer');

messageBoardForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const fullNameValue = fullNameInput.value.trim();
    const messageValue = messageInput.value.trim();

    const messageWrapper = document.createElement('div');
    messageWrapper.classList.add('col-md-6');

    messageWrapper.innerHTML = `
        <div class="message-card">
            <div class="d-flex align-items-center mb-2">
                <svg class="avatar-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
                    <path fill-rule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
                </svg>
                <span class="fw-bold text-primary">${fullNameValue}</span>
            </div>
            <p class="mb-0 text-muted small">${messageValue}</p>
        </div>
    `;

    messageContainer.appendChild(messageWrapper);

    fullNameInput.value = '';
    messageInput.value = '';
})