# 🔗 QrCool - Extensão para Navegador

Uma extensão simples e elegante que converte texto ou links em QR Code de forma rápida e intuitiva.

## 👤 Autor

- **Anderson de Castro** (com utilização de Claude AI)


## ✨ Funcionalidades

- **Geração Rápida**: Converte qualquer texto ou URL em QR Code
- **URL Atual**: Botão para capturar automaticamente a URL da aba atual
- **Texto Selecionado**: Captura texto selecionado na página
- **Menu de Contexto**: Clique direito em texto selecionado ou links
- **Download**: Salve o QR Code como imagem PNG
- **Copiar**: Copie o QR Code para a área de transferência
- **Interface Moderna**: Design atrativo com Bootstrap e animações

## 🚀 Como Testar Localmente

### Passo 1: Preparar os Arquivos

1. Crie uma pasta para a extensão (ex: `qr-generator-extension`)
2. Salve todos os arquivos fornecidos nesta pasta:
   - `manifest.json`
   - `popup.html`
   - `popup.js`
   - `background.js`
   - `content.js`

### Passo 2: Criar Ícones (Opcional)

Crie uma pasta `icons` dentro da pasta da extensão e adicione ícones nos tamanhos:
- `icon16.png` (16x16px)
- `icon32.png` (32x32px)  
- `icon48.png` (48x48px)
- `icon128.png` (128x128px)

*Se não tiver ícones, a extensão funcionará normalmente, apenas sem ícone personalizado.*

### Passo 3: Carregar no Chrome

1. **Abra o Chrome** e digite na barra de endereços:
   ```
   chrome://extensions/
   ```

2. **Ative o Modo Desenvolvedor** (Developer mode):
   - No canto superior direito, ative o toggle "Modo do desenvolvedor"

3. **Carregue a Extensão**:
   - Clique em "Carregar sem compactação" (Load unpacked)
   - Selecione a pasta onde salvou os arquivos da extensão
   - Clique em "Selecionar pasta"

### Passo 4: Testar a Extensão

A extensão agora deve aparecer na lista de extensões. Você pode testá-la de várias formas:

#### 🖱️ **Através do Ícone**:
- Clique no ícone da extensão na barra de ferramentas do Chrome
- Digite um texto ou URL no campo
- Clique em "Gerar QR Code"

#### 🌐 **URL Atual**:
- Abra qualquer site
- Clique no ícone da extensão
- Clique em "URL Atual" para gerar QR Code da página atual

#### 📝 **Texto Selecionado**:
- Selecione qualquer texto em uma página
- Clique no ícone da extensão
- Clique em "Texto Selecionado"

#### 🖱️ **Menu de Contexto**:
- Selecione texto em qualquer página
- Clique com botão direito
- Escolha "Gerar QR Code para [texto selecionado]"

#### 🔗 **Links**:
- Clique com botão direito em qualquer link
- Escolha "Gerar QR Code para este link"

## 🛠️ Estrutura dos Arquivos

```
qr-generator-extension/
├── manifest.json          # Configurações da extensão
├── popup.html             # Interface principal
├── popup.js               # Lógica da interface
├── qr-generator.js        # Gerador de QR Code REAL e funcional
├── background.js          # Service Worker
├── content.js             # Script injetado nas páginas
└── icons/                 # Ícones da extensão (opcional)
    ├── icon16.png
    ├── icon32.png
    ├── icon48.png
    └── icon128.png
```

## 🎨 Personalização

Você pode personalizar:
- **Cores**: Modifique as variáveis CSS no `popup.html`
- **Tamanho do QR**: Altere o `width` e `height` no `popup.js`
- **Qualidade**: Modifique o `errorCorrectionLevel` no `popup.js`

## 🔧 Para Publicar na Chrome Web Store

1. Compacte toda a pasta da extensão em um arquivo ZIP
2. Acesse [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/developer/dashboard)
3. Faça upload do ZIP e preencha as informações solicitadas

## 📱 Compatibilidade

- **Chrome**: Versão 88+
- **Edge**: Versão 88+
- **Opera**: Versão 74+
- **Outros navegadores baseados em Chromium**

## 🆘 Solução de Problemas

**Extensão não aparece**:
- Verifique se o modo desenvolvedor está ativado
- Confirme se todos os arquivos estão na pasta correta

**QR Code não gera**:
- Verifique se há texto no campo de entrada
- Abra o console do navegador (F12) para ver erros

**Menu de contexto não aparece**:
- Recarregue a extensão em chrome://extensions/
- Reinicie o navegador

## 📄 Licença

Este projeto é de código aberto. Sinta-se livre para modificar e distribuir.
