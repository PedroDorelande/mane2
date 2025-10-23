# 🤖 Guia: Rodar Zero Treta no Android Studio

## Pré-requisitos

### 1. Instalar o Android Studio

**Download:**
- Acesse: https://developer.android.com/studio
- Baixe e instale a versão mais recente

**Durante a instalação:**
- ✅ Marque "Android SDK"
- ✅ Marque "Android SDK Platform"
- ✅ Marque "Android Virtual Device (AVD)"

---

## Configuração Inicial (Fazer apenas uma vez)

### Passo 1: Configurar o Android SDK

1. **Abra o Android Studio**

2. **Configure o SDK:**
   - Vá em: `File` → `Settings` (ou `Configure` → `Settings` na tela inicial)
   - Navegue até: `Appearance & Behavior` → `System Settings` → `Android SDK`

3. **Instale as versões necessárias:**

   **Aba "SDK Platforms":**
   - ✅ Marque `Android 13.0 (Tiramisu)` - API Level 33
   - ✅ Marque `Android 12.0 (S)` - API Level 31
   - ✅ Clique em "Apply" e aguarde o download

   **Aba "SDK Tools":**
   - ✅ Android SDK Build-Tools 33.x.x
   - ✅ Android Emulator
   - ✅ Android SDK Platform-Tools
   - ✅ Intel x86 Emulator Accelerator (HAXM installer)
   - ✅ Clique em "Apply" e aguarde o download

### Passo 2: Configurar Variáveis de Ambiente

**Windows:**

1. **Encontre o caminho do SDK:**
   - No Android Studio, vá em Settings → Android SDK
   - Copie o "Android SDK Location" (algo como `C:\Users\SeuNome\AppData\Local\Android\Sdk`)

2. **Adicione as variáveis:**
   - Pressione `Win + Pause` ou busque por "Variáveis de Ambiente"
   - Clique em "Variáveis de Ambiente"
   - Em "Variáveis do Sistema", clique em "Novo":

   **Variável 1:**
   ```
   Nome: ANDROID_HOME
   Valor: C:\Users\Samsung\AppData\Local\Android\Sdk
   ```

3. **Edite a variável PATH:**
   - Selecione "Path" e clique em "Editar"
   - Clique em "Novo" e adicione:
   ```
   %ANDROID_HOME%\platform-tools
   %ANDROID_HOME%\tools
   %ANDROID_HOME%\emulator
   ```

4. **Teste a configuração:**
   ```bash
   # Abra um NOVO terminal (importante!)
   adb --version
   # Deve mostrar a versão do ADB
   ```

### Passo 3: Criar um Emulador Android

1. **Abra o AVD Manager:**
   - No Android Studio, clique no ícone 📱 "Device Manager" (barra lateral direita)
   - Ou vá em: `Tools` → `Device Manager`

2. **Crie um novo dispositivo:**
   - Clique em "Create Device"

3. **Escolha um dispositivo:**
   - Recomendado: **Pixel 5** ou **Pixel 6**
   - Clique em "Next"

4. **Escolha a imagem do sistema:**
   - Aba "Recommended"
   - Selecione: **Tiramisu (API Level 33)** com **Google APIs**
   - Se não estiver baixado, clique em "Download" ao lado
   - Clique em "Next"

5. **Configure o AVD:**
   - Nome: `Pixel_5_API_33` (ou o que preferir)
   - Startup orientation: Portrait
   - ✅ Marque "Enable Device Frame"
   - Clique em "Finish"

---

## Rodando o App no Emulador

### Método 1: Usando Expo (Mais Rápido - Recomendado)

**1. Inicie o emulador Android:**

Opção A - Pelo Android Studio:
- Abra o "Device Manager"
- Clique no ▶️ (Play) ao lado do seu emulador

Opção B - Pela linha de comando:
```bash
# Liste os emuladores disponíveis
emulator -list-avds

# Inicie o emulador (substitua pelo nome do seu)
emulator -avd Pixel_5_API_33
```

**2. Aguarde o emulador carregar completamente** (até ver a tela inicial do Android)

**3. Inicie o Expo:**
```bash
npx expo start
```

**4. Quando o QR code aparecer, pressione `a`:**
```bash
› Press a │ open Android
```

O Expo vai automaticamente:
- ✅ Detectar o emulador
- ✅ Instalar o Expo Go no emulador
- ✅ Abrir seu app Zero Treta

---

### Método 2: Build Nativo (Development Build)

Para ter mais controle e melhor performance:

**1. Instale o EAS CLI:**
```bash
npm install -g eas-cli
```

**2. Crie uma conta Expo (se não tiver):**
```bash
eas login
```

**3. Configure o projeto:**
```bash
eas build:configure
```

**4. Crie um development build:**
```bash
# Para Android
npx expo run:android
```

Este comando irá:
- ✅ Criar uma build nativa
- ✅ Instalar no emulador automaticamente
- ✅ Abrir o app

**Vantagens do Development Build:**
- ⚡ Melhor performance
- 🔧 Suporte completo a bibliotecas nativas
- 🎯 Mais próximo do app de produção

---

## Comandos Úteis

### Gerenciar Emulador

```bash
# Listar emuladores disponíveis
emulator -list-avds

# Iniciar emulador
emulator -avd NOME_DO_EMULADOR

# Iniciar emulador com mais RAM
emulator -avd NOME_DO_EMULADOR -memory 4096

# Fechar emulador pela linha de comando
adb -s emulator-5554 emu kill
```

### Gerenciar ADB

```bash
# Ver dispositivos conectados
adb devices

# Reiniciar ADB
adb kill-server
adb start-server

# Instalar APK manualmente
adb install caminho/para/app.apk

# Desinstalar app
adb uninstall com.zerotreta.app

# Ver logs do Android
adb logcat

# Ver logs filtrados
adb logcat | findstr "ReactNative"
```

### Expo no Android

```bash
# Abrir no Android (com emulador já rodando)
npx expo start
# Depois pressione 'a'

# Ou diretamente
npx expo start --android

# Com cache limpo
npx expo start --android --clear

# Rodar build de desenvolvimento
npx expo run:android

# Rodar em dispositivo físico específico
npx expo run:android --device
```

---

## Configurar Google Maps API (IMPORTANTE!)

### 1. Obter a API Key

1. Acesse: https://console.cloud.google.com/
2. Crie um novo projeto ou selecione um existente
3. Vá em "APIs & Services" → "Credentials"
4. Clique em "Create Credentials" → "API Key"
5. Copie a chave gerada

### 2. Habilitar APIs necessárias

No Google Cloud Console:
1. Vá em "APIs & Services" → "Library"
2. Procure e habilite:
   - ✅ Maps SDK for Android
   - ✅ Maps SDK for iOS (se for testar no iOS também)

### 3. Adicionar a chave no projeto

**Edite o arquivo `app.json`:**

```json
{
  "expo": {
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "COLE_SUA_API_KEY_AQUI"
        }
      }
    }
  }
}
```

**Exemplo:**
```json
{
  "expo": {
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "AIzaSyBxXxXxXxXxXxXxXxXxXxXxXxXxXxX"
        }
      }
    }
  }
}
```

### 4. Reinicie o app

```bash
# Pare o Expo (Ctrl+C)
# Reinicie com cache limpo
npx expo start --clear
# Pressione 'a' para Android
```

---

## Problemas Comuns e Soluções

### ❌ Problema: "No devices connected"

**Solução:**
```bash
# Verifique se o emulador está rodando
adb devices

# Se não aparecer nada, reinicie o ADB
adb kill-server
adb start-server

# Inicie o emulador
emulator -avd Pixel_5_API_33
```

---

### ❌ Problema: "Could not connect to development server"

**Solução:**

1. **Configure o Metro bundler URL no emulador:**
   - No emulador, abra o Expo Go
   - Pressione Ctrl+M (no emulador Android)
   - Selecione "Settings"
   - Em "Debug server host", coloque: `10.0.2.2:8081`

2. **Ou use o tunnel mode:**
   ```bash
   npx expo start --tunnel
   ```

---

### ❌ Problema: Emulador muito lento

**Soluções:**

1. **Habilite a aceleração de hardware:**
   - No Android Studio: Tools → SDK Manager → SDK Tools
   - ✅ Instale "Intel x86 Emulator Accelerator (HAXM)"

2. **Crie um emulador com menos recursos:**
   - Escolha um dispositivo menor (ex: Pixel 3)
   - Configure menos RAM (2GB é suficiente)

3. **Use um dispositivo físico:**
   ```bash
   # Conecte seu celular via USB
   # Ative "Depuração USB" nas configurações de desenvolvedor
   adb devices
   npx expo start
   # Pressione 'a'
   ```

---

### ❌ Problema: "INSTALL_FAILED_INSUFFICIENT_STORAGE"

**Solução:**

1. **Limpe o emulador:**
   - No Device Manager, clique em ⋮ (três pontos)
   - Selecione "Wipe Data"

2. **Ou crie um emulador com mais espaço:**
   - Ao criar o AVD, em "Advanced Settings"
   - Aumente "Internal Storage" para 4GB ou mais

---

### ❌ Problema: Mapa aparece em branco

**Solução:**

1. **Verifique se adicionou a API Key no app.json**

2. **Verifique se habilitou "Maps SDK for Android"** no Google Cloud

3. **Verifique se o billing está ativo** no Google Cloud
   - Google Maps requer billing (mas dá $200 grátis/mês)

4. **Reinicie com cache limpo:**
   ```bash
   npx expo start --clear
   ```

---

## Performance Tips

### Para Desenvolvimento Mais Rápido

1. **Use Fast Refresh:**
   - Já ativado por padrão
   - Salve o arquivo e veja as mudanças instantaneamente

2. **Desabilite animações no emulador:**
   - Settings → System → Developer options
   - Window animation scale: 0.5x
   - Transition animation scale: 0.5x
   - Animator duration scale: 0.5x

3. **Use o Hermes engine:**
   - Já ativado por padrão no Expo

---

## Atalhos Úteis

### No Terminal (com Expo rodando):

```
a - Abrir no Android
i - Abrir no iOS (só macOS)
w - Abrir no navegador
r - Recarregar app
m - Alternar menu
c - Limpar cache
```

### No Emulador Android:

```
Ctrl + M - Abrir menu de desenvolvedor
R R (dois R rápidos) - Recarregar app
Ctrl + Shift + Z - Shake gesture
```

---

## Checklist Final

Antes de começar a desenvolver, certifique-se:

- [x] Android Studio instalado
- [x] Android SDK configurado
- [x] Variáveis de ambiente ANDROID_HOME configuradas
- [x] Emulador criado
- [x] Google Maps API Key adicionada ao app.json
- [x] Dependências instaladas (`npm install --legacy-peer-deps`)
- [x] Emulador rodando
- [x] Expo iniciado (`npx expo start`)
- [x] App abrindo no emulador

---

## Próximos Passos

Agora que você tem tudo configurado:

1. **Teste todas as funcionalidades:**
   - ✅ Mapa carrega
   - ✅ Botões funcionam
   - ✅ Modais abrem
   - ✅ Busca funciona

2. **Comece a integrar o backend:**
   - Ver TODO comments no código
   - Integrar API de reportes
   - Integrar dados de estacionamentos
   - Implementar heatmap

3. **Customize o app:**
   - Edite cores em `src/constants/theme.js`
   - Adicione novas funcionalidades
   - Melhore a UX

---

## Recursos Adicionais

- **Android Developers:** https://developer.android.com/
- **Expo Documentation:** https://docs.expo.dev/
- **React Native Maps:** https://github.com/react-native-maps/react-native-maps
- **Troubleshooting completo:** Ver arquivo `TROUBLESHOOTING.md`

---

Boa sorte com o desenvolvimento! 🚀🤖

Se precisar de ajuda, consulte também:
- [README.md](README.md) - Documentação completa
- [QUICKSTART.md](QUICKSTART.md) - Guia rápido
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Solução de problemas
