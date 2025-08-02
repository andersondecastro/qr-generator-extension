// Content script para capturar texto selecionado
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getSelectedText') {
        const selectedText = window.getSelection().toString().trim();
        sendResponse({selectedText: selectedText});
        return true; // Importante para resposta assíncrona
    }
});

// Função para detectar URLs no texto selecionado
function isValidURL(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Adicionar funcionalidade de duplo clique em links (opcional)
document.addEventListener('dblclick', function(e) {
    // Se o usuário der duplo clique em um link, pode abrir diretamente o QR
    if (e.target.tagName === 'A' && e.ctrlKey) {
        e.preventDefault();
        const url = e.target.href;
        chrome.runtime.sendMessage({
            action: 'openPopupWithText',
            text: url
        });
    }
});