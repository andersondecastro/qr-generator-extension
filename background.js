// Service Worker para a extensão
chrome.runtime.onInstalled.addListener(() => {
    // Criar menu de contexto
    chrome.contextMenus.create({
        id: 'generateQRFromText',
        title: 'Gerar QR Code para "%s"',
        contexts: ['selection']
    });
    
    chrome.contextMenus.create({
        id: 'generateQRFromLink',
        title: 'Gerar QR Code para este link',
        contexts: ['link']
    });
});

// Lidar com cliques no menu de contexto
chrome.contextMenus.onClicked.addListener((info, tab) => {
    let textToConvert = '';
    
    if (info.menuItemId === 'generateQRFromText') {
        textToConvert = info.selectionText;
    } else if (info.menuItemId === 'generateQRFromLink') {
        textToConvert = info.linkUrl;
    }
    
    if (textToConvert) {
        // Abrir popup com o texto
        chrome.action.openPopup();
        
        // Enviar texto para o popup (será capturado quando o popup abrir)
        chrome.storage.local.set({
            pendingText: textToConvert
        });
    }
});

// Lidar com mensagens do content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'openPopupWithText') {
        chrome.storage.local.set({
            pendingText: request.text
        });
        chrome.action.openPopup();
    }
});