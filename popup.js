document.addEventListener('DOMContentLoaded', function() {
    const textInput = document.getElementById('textInput');
    const generateBtn = document.getElementById('generateQR');
    const getCurrentUrlBtn = document.getElementById('getCurrentUrl');
    const getSelectedTextBtn = document.getElementById('getSelectedText');
    const qrResult = document.getElementById('qrResult');
    const qrActions = document.getElementById('qrActions');
    const downloadBtn = document.getElementById('downloadQR');
    const copyBtn = document.getElementById('copyQR');
    
    let currentQRCanvas = null;

    // Gerar QR Code
    generateBtn.addEventListener('click', function() {
        const text = textInput.value.trim();
        
        if (!text) {
            showMessage('Por favor, digite algum texto ou URL!', 'warning');
            return;
        }
        
        generateQRCode(text);
    });

    // Pegar URL atual
    getCurrentUrlBtn.addEventListener('click', function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            const currentUrl = tabs[0].url;
            textInput.value = currentUrl;
            generateQRCode(currentUrl);
        });
    });

    // Pegar texto selecionado
    getSelectedTextBtn.addEventListener('click', function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            // Primeiro injetar o content script se necessário
            chrome.scripting.executeScript({
                target: {tabId: tabs[0].id},
                func: () => window.getSelection().toString().trim()
            }, (results) => {
                if (chrome.runtime.lastError) {
                    showMessage('Erro ao acessar a página!', 'error');
                    return;
                }
                
                const selectedText = results[0].result;
                if (selectedText) {
                    textInput.value = selectedText;
                    generateQRCode(selectedText);
                } else {
                    showMessage('Nenhum texto selecionado na página!', 'info');
                }
            });
        });
    });

    // Download QR Code
    downloadBtn.addEventListener('click', function() {
        if (currentQRCanvas) {
            const link = document.createElement('a');
            link.download = 'qrcode.png';
            link.href = currentQRCanvas.toDataURL();
            link.click();
        }
    });

    // Copiar QR Code
    copyBtn.addEventListener('click', function() {
        if (currentQRCanvas) {
            currentQRCanvas.toBlob(function(blob) {
                const item = new ClipboardItem({'image/png': blob});
                navigator.clipboard.write([item]).then(function() {
                    showMessage('QR Code copiado!', 'success');
                }).catch(function() {
                    showMessage('Erro ao copiar QR Code', 'error');
                });
            });
        }
    });

    // Gerar QR Code
    function generateQRCode(text) {
        showLoading();
        
        // Limpar resultado anterior
        qrResult.innerHTML = '';
        qrActions.classList.add('d-none');
        
        // Criar canvas para o QR Code
        const canvas = document.createElement('canvas');
        
        // Usar novo gerador mais confiável
        QRGenerator.generate(canvas, text, {
            width: 200,
            height: 200
        }, function(error) {
            if (error) {
                console.error('Erro ao gerar QR Code:', error);
                showMessage('Erro ao gerar QR Code!', 'error');
                return;
            }
            
            showQRResult(canvas);
        });
    }

    // Mostrar resultado do QR Code
    function showQRResult(canvas) {
        canvas.classList.add('fade-in');
        canvas.id = 'qrCode';
        qrResult.appendChild(canvas);
        
        // Salvar referência do canvas
        currentQRCanvas = canvas;
        
        // Mostrar ações
        qrActions.classList.remove('d-none');
    }

    // Mostrar loading
    function showLoading() {
        qrResult.innerHTML = `
            <div class="loading">
                <div class="spinner-border spinner-border-sm" role="status"></div>
                <p class="mt-2 mb-0">Gerando QR Code...</p>
            </div>
        `;
    }

    // Mostrar mensagem
    function showMessage(message, type = 'info') {
        const alertClass = {
            'success': 'alert-success',
            'error': 'alert-danger',
            'warning': 'alert-warning',
            'info': 'alert-info'
        };
        
        const icon = {
            'success': 'bi-check-circle',
            'error': 'bi-exclamation-triangle',
            'warning': 'bi-exclamation-triangle',
            'info': 'bi-info-circle'
        };
        
        const alert = document.createElement('div');
        alert.className = `alert ${alertClass[type]} alert-dismissible fade show`;
        alert.innerHTML = `
            <i class="bi ${icon[type]}"></i> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        // Inserir no topo do card
        const cardBody = document.querySelector('.card-body');
        cardBody.insertBefore(alert, cardBody.firstChild);
        
        // Auto remover após 3 segundos
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 3000);
    }

    // Enter para gerar QR Code
    textInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            generateBtn.click();
        }
    });

    // Verificar se há texto pendente do menu de contexto
    chrome.storage.local.get(['pendingText'], function(result) {
        if (result.pendingText) {
            textInput.value = result.pendingText;
            generateQRCode(result.pendingText);
            // Limpar o texto pendente
            chrome.storage.local.remove('pendingText');
        }
    });

    // Auto-focar no input
    textInput.focus();
});