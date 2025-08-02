// Implementação de QR Code real usando API do Google Charts (mais confiável)
const QRCodeSimple = {
    generate: function(canvas, text, options, callback) {
        const size = options?.width || 200;
        
        // Usar API do Google Charts para QR Code real
        const apiUrl = `https://chart.googleapis.com/chart?chs=${size}x${size}&cht=qr&chl=${encodeURIComponent(text)}&choe=UTF-8`;
        
        // Criar imagem
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = function() {
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            
            // Desenhar fundo branco
            ctx.fillStyle = options?.colorLight || '#ffffff';
            ctx.fillRect(0, 0, size, size);
            
            // Desenhar QR Code
            ctx.drawImage(img, 0, 0, size, size);
            
            if (callback) callback(null);
        };
        
        img.onerror = function() {
            console.log('API do Google falhou, tentando alternativa...');
            // Fallback para API alternativa
            QRCodeSimple.generateAlternative(canvas, text, options, callback);
        };
        
        img.src = apiUrl;
    },
    
    generateAlternative: function(canvas, text, options, callback) {
        // API alternativa - QR Server
        const size = options?.width || 200;
        const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`;
        
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = function() {
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            
            ctx.fillStyle = options?.colorLight || '#ffffff';
            ctx.fillRect(0, 0, size, size);
            ctx.drawImage(img, 0, 0, size, size);
            
            if (callback) callback(null);
        };
        
        img.onerror = function() {
            console.log('APIs externas falharam, usando QR Code offline...');
            // Se todas as APIs falharem, usar implementação offline básica
            QRCodeSimple.generateOffline(canvas, text, options);
            if (callback) callback(null);
        };
        
        img.src = apiUrl;
    },
    
    generateOffline: function(canvas, text, options) {
        // Usar implementação offline mais robusta
        QROffline.generate(canvas, text, options);
    }
};