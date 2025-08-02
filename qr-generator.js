// Gerador de QR Code simples e funcional
const QRGenerator = {
    generate: function(canvas, text, options, callback) {
        const size = options?.width || 200;
        
        // Método 1: Usar API do QR Server (mais confiável)
        this.generateWithAPI(canvas, text, size, callback);
    },
    
    generateWithAPI: function(canvas, text, size, callback) {
        // URL da API do QR Server
        const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}&format=png`;
        
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = function() {
            try {
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext('2d');
                
                // Limpar canvas
                ctx.clearRect(0, 0, size, size);
                
                // Desenhar QR Code
                ctx.drawImage(img, 0, 0, size, size);
                
                if (callback) callback(null);
            } catch (error) {
                console.error('Erro ao desenhar QR Code:', error);
                if (callback) callback(error);
            }
        };
        
        img.onerror = function(error) {
            console.warn('API QR Server falhou, tentando alternativa...');
            QRGenerator.generateWithGoogleAPI(canvas, text, size, callback);
        };
        
        // Definir timeout para a requisição
        setTimeout(() => {
            if (!img.complete) {
                console.warn('Timeout na API, tentando alternativa...');
                QRGenerator.generateWithGoogleAPI(canvas, text, size, callback);
            }
        }, 5000);
        
        img.src = apiUrl;
    },
    
    generateWithGoogleAPI: function(canvas, text, size, callback) {
        // API do Google Charts como backup
        const apiUrl = `https://chart.googleapis.com/chart?chs=${size}x${size}&cht=qr&chl=${encodeURIComponent(text)}&choe=UTF-8`;
        
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = function() {
            try {
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext('2d');
                
                ctx.clearRect(0, 0, size, size);
                ctx.drawImage(img, 0, 0, size, size);
                
                if (callback) callback(null);
            } catch (error) {
                console.error('Erro ao desenhar QR Code com Google API:', error);
                QRGenerator.generateFallback(canvas, text, size, callback);
            }
        };
        
        img.onerror = function() {
            console.warn('Google API também falhou, usando fallback...');
            QRGenerator.generateFallback(canvas, text, size, callback);
        };
        
        img.src = apiUrl;
    },
    
    generateFallback: function(canvas, text, size, callback) {
        try {
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            
            // Fundo branco
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, size, size);
            
            // Borda
            ctx.strokeStyle = '#333333';
            ctx.lineWidth = 3;
            ctx.strokeRect(10, 10, size - 20, size - 20);
            
            // Título
            ctx.fillStyle = '#333333';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('QR CODE', size / 2, 40);
            
            // Subtítulo
            ctx.font = '12px Arial';
            ctx.fillText('(Modo Offline)', size / 2, 60);
            
            // Desenhar o texto principal
            ctx.font = '14px Arial';
            const words = this.wrapText(text, 25);
            const startY = size / 2 - (words.length * 8);
            
            words.forEach((word, index) => {
                ctx.fillText(word, size / 2, startY + (index * 16));
            });
            
            // Adicionar ícone QR simples
            this.drawSimpleQRIcon(ctx, size / 2 - 15, size - 60, 30);
            
            if (callback) callback(null);
            
        } catch (error) {
            console.error('Erro no fallback:', error);
            if (callback) callback(error);
        }
    },
    
    wrapText: function(text, maxLength) {
        const words = [];
        for (let i = 0; i < text.length; i += maxLength) {
            words.push(text.substr(i, maxLength));
        }
        return words;
    },
    
    drawSimpleQRIcon: function(ctx, x, y, size) {
        const cellSize = size / 6;
        
        ctx.fillStyle = '#333333';
        
        // Padrão simples que lembra QR Code
        const pattern = [
            [1,1,1,0,1,1],
            [1,0,1,0,1,0],
            [1,1,1,0,1,1],
            [0,0,0,0,0,0],
            [1,0,1,1,0,1],
            [1,1,0,1,1,1]
        ];
        
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                if (pattern[i][j]) {
                    ctx.fillRect(x + j * cellSize, y + i * cellSize, cellSize - 1, cellSize - 1);
                }
            }
        }
    }
};