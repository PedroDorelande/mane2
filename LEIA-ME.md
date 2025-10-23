# Zero Treta - App de Segurança 🛡️

Aplicativo de segurança em React Native focado em mapeamento de áreas de risco, navegação segura e sistema de reportes comunitários para Fortaleza.

## 🚀 Início Rápido

### Opção 1: Testar no seu Celular (Mais Rápido)

1. **Instale o Expo Go no seu celular:**
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. **Inicie o servidor:**
   ```bash
   npx expo start
   ```

3. **Escaneie o QR code** que aparecerá no terminal

### Opção 2: Rodar no Android Studio

**📱 Ver guia completo:** [GUIA_ANDROID_STUDIO.md](GUIA_ANDROID_STUDIO.md)

**Resumo rápido:**
1. Instale o Android Studio
2. Crie um emulador Android
3. Configure ANDROID_HOME
4. Execute:
   ```bash
   # Inicie o emulador primeiro
   emulator -avd NOME_DO_SEU_EMULADOR

   # Em outro terminal, inicie o Expo
   npx expo start

   # Pressione 'a' para abrir no Android
   ```

---

## 📋 O Que Já Está Pronto

### ✅ Telas e Componentes Implementados

1. **DashboardScreen** - Tela principal com mapa
   - Mapa em tela cheia do Google Maps
   - Barra de busca flutuante
   - Botão de perfil
   - 4 botões de ação rápida
   - Botão SOS de emergência

2. **ReportModal** - Modal de Reportes
   - 4 categorias de incidentes
   - Campo de descrição
   - Upload de fotos/vídeos
   - Botão de envio

3. **ParkingModal** - Localizador de Estacionamentos
   - Lista de estacionamentos próximos
   - Níveis de segurança (Alto/Médio/Baixo)
   - Informações de features e preços

4. **NavigationCard** - Card de Navegação
   - Informações de rota (tempo e distância)
   - Botão "Iniciar Navegação"
   - Botão de reporte durante navegação

### 🎨 Sistema de Design Completo

- Paleta de cores moderna
- Tipografia responsiva
- Sistema de espaçamentos
- Sombras e elevações
- Tudo centralizad em `src/constants/theme.js`

---

## 🏗️ Estrutura do Projeto

```
zerro-treta-app/
├── src/
│   ├── screens/
│   │   └── DashboardScreen.js      # Tela principal
│   ├── components/
│   │   ├── Header.js               # Busca + perfil
│   │   ├── ActionMenu.js           # 4 botões de ação
│   │   ├── SOSButton.js            # Botão emergência
│   │   ├── NavigationCard.js       # Card de rota
│   │   ├── ReportModal.js          # Modal reportes
│   │   └── ParkingModal.js         # Modal estacionamentos
│   └── constants/
│       └── theme.js                # Design tokens
├── App.js                          # Raiz do app
├── package.json                    # Dependências
└── app.json                        # Config Expo
```

---

## 🔧 Configuração Necessária

### 1. Instalar Dependências (JÁ FEITO ✅)

```bash
npm install --legacy-peer-deps
```

### 2. Configurar Google Maps API (IMPORTANTE! ⚠️)

**Passo a passo:**

1. **Obtenha uma chave API:**
   - Acesse: https://console.cloud.google.com/
   - Crie um projeto
   - Vá em "APIs & Services" → "Credentials"
   - Crie uma "API Key"

2. **Habilite as APIs:**
   - Maps SDK for Android
   - Maps SDK for iOS (opcional)

3. **Adicione a chave no projeto:**

   Edite o arquivo `app.json` nas linhas 28-32:

   ```json
   {
     "expo": {
       "android": {
         "config": {
           "googleMaps": {
             "apiKey": "COLE_SUA_CHAVE_AQUI"
           }
         }
       }
     }
   }
   ```

4. **Reinicie o app:**
   ```bash
   npx expo start --clear
   ```

---

## 📱 Funcionalidades

### 1. Mapa de Calor de Risco em Tempo Real
- Visualização de áreas perigosas em Fortaleza
- Camada de heatmap (pronta para integração de dados)
- Localização do usuário em tempo real

### 2. Sistema de Reportes Comunitários
- **Categorias:**
  - 🔪 Assalto
  - 👁️ Atividade Suspeita
  - 🎨 Vandalismo
  - 💡 Área Mal Iluminada
- Upload de fotos/vídeos
- Descrição detalhada

### 3. Navegação Segura
- Rotas considerando áreas de risco
- Informações de tempo e distância
- Botão de reporte durante navegação

### 4. Estacionamentos Seguros
- Lista de estacionamentos próximos
- Avaliação de segurança
- Features: iluminação, vigilância, câmeras
- Informações de preço

### 5. Botão SOS
- Alerta de emergência rápido
- Posicionado no canto inferior direito
- Fácil acesso em situações críticas

---

## 🎯 Próximos Passos (Backend)

Os componentes estão prontos e marcados com comentários `// TODO:` para integração:

### APIs Necessárias

1. **Autenticação:**
   - Login/Cadastro
   - Perfil do usuário

2. **Reportes:**
   - POST /reportes - Criar reporte
   - GET /reportes - Listar reportes
   - Upload de mídia

3. **Mapa:**
   - GET /heatmap - Dados do mapa de calor
   - GET /areas-risco - Áreas perigosas

4. **Estacionamentos:**
   - GET /estacionamentos - Lista de estacionamentos
   - GET /estacionamentos/:id - Detalhes

5. **Navegação:**
   - POST /rotas - Calcular rota segura
   - GET /rotas/:id - Acompanhar rota

6. **SOS:**
   - POST /sos - Alertar emergência
   - Notificar contatos

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Uso |
|-----------|--------|-----|
| React Native | 0.74.5 | Framework mobile |
| Expo | ~51.0 | Toolchain |
| React Navigation | 6.1.18 | Navegação |
| react-native-maps | 1.14.0 | Google Maps |
| @gorhom/bottom-sheet | 4.6.4 | Modais |
| react-native-vector-icons | 10.0.3 | Ícones |
| react-native-reanimated | 3.10.1 | Animações |

---

## 📚 Documentação

| Arquivo | Descrição |
|---------|-----------|
| [GUIA_ANDROID_STUDIO.md](GUIA_ANDROID_STUDIO.md) | **Guia completo para rodar no Android Studio** |
| [QUICKSTART.md](QUICKSTART.md) | Guia rápido em inglês |
| [README.md](README.md) | Documentação completa em inglês |
| [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | Visão geral técnica |
| [COMPONENT_HIERARCHY.md](COMPONENT_HIERARCHY.md) | Arquitetura de componentes |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Solução de problemas |

---

## 🎨 Personalização

### Mudar Cores

Edite `src/constants/theme.js`:

```javascript
export const COLORS = {
  primary: '#FF3B30',    // Vermelho principal
  secondary: '#007AFF',  // Azul
  success: '#34C759',    // Verde
  warning: '#FF9500',    // Laranja
  // ... adicione suas cores
};
```

### Mudar Local do Mapa

Edite `src/screens/DashboardScreen.js` (linha ~14):

```javascript
const FORTALEZA_COORDS = {
  latitude: -3.7172,     // Sua latitude
  longitude: -38.5433,   // Sua longitude
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};
```

### Adicionar Estacionamentos

Edite `src/components/ParkingModal.js` (linha ~17):

```javascript
const PARKING_DATA = [
  {
    id: '1',
    name: 'Seu Estacionamento',
    securityLevel: 'high',
    distance: '1.0 km',
    features: ['Iluminado', 'Vigiado'],
    price: 'R$ 10/hora',
  },
  // ... adicione mais
];
```

---

## ⚙️ Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
npx expo start

# Abrir no Android (com emulador rodando)
npx expo start --android
# ou pressione 'a' após npx expo start

# Abrir no iOS (só macOS)
npx expo start --ios

# Limpar cache e reiniciar
npx expo start --clear

# Ver dispositivos conectados
adb devices

# Instalar dependências
npm install --legacy-peer-deps

# Corrigir versões de pacotes
npx expo install --fix
```

---

## 🐛 Problemas Comuns

### Mapa em branco
- ✅ Verifique se adicionou a API key no `app.json`
- ✅ Verifique se habilitou "Maps SDK for Android"
- ✅ Verifique se o billing está ativo no Google Cloud

### Metro bundler travado
```bash
# Mate o processo
# Windows:
taskkill //PID (número) //F

# Reinicie
npx expo start --clear
```

### Erro de dependências
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

**Ver mais soluções:** [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

## 📞 Suporte

- **Expo Docs:** https://docs.expo.dev/
- **React Native Maps:** https://github.com/react-native-maps/react-native-maps
- **Stack Overflow:** Procure por "expo" ou "react-native"

---

## 📄 Licença

Este é um projeto boilerplate para desenvolvimento livre.

---

## ✨ Features Planejadas

- [ ] Modo offline
- [ ] Chat entre usuários
- [ ] Sistema de pontos/gamificação
- [ ] Notificações push
- [ ] Dark mode
- [ ] Múltiplos idiomas
- [ ] Histórico de navegações
- [ ] Compartilhamento social

---

**Desenvolvido com ❤️ usando React Native + Expo**

Versão: 1.0.0 | Outubro 2025
