# Zero Treta - App de Segurança

Aplicativo de segurança em React Native com foco em mapeamento de áreas de risco, navegação segura e sistema de reportes comunitários.

## Funcionalidades Principais

### 1. Mapa de Calor de Risco em Tempo Real
- Visualização de áreas de risco em Fortaleza usando Google Maps
- Heatmap de incidentes reportados pela comunidade
- Interface flutuante sobre o mapa

### 2. Sistema de Ocorrências Comunitárias (Crowdsourcing)
- Reporte de incidentes com categorias:
  - Assalto
  - Atividade Suspeita
  - Vandalismo
  - Área Mal Iluminada
- Adição de fotos/vídeos aos reportes
- Descrição detalhada dos incidentes

### 3. Navegação e Rotas Seguras (Safe Routing)
- Rotas otimizadas considerando áreas de risco
- Informações de tempo e distância
- Navegação passo a passo
- Botão de reporte durante a navegação

### 4. Localizador de Estacionamento Seguro
- Lista de estacionamentos próximos
- Níveis de segurança (Alto, Médio, Baixo)
- Informações sobre iluminação, vigilância e câmeras
- Preços e distância

### 5. Botão SOS
- Alerta de emergência rápido
- Posicionado estrategicamente na tela

## Estrutura do Projeto

```
zerro-treta-app/
├── src/
│   ├── screens/
│   │   └── DashboardScreen.js      # Tela principal com mapa
│   ├── components/
│   │   ├── Header.js               # Barra de pesquisa e perfil
│   │   ├── ActionMenu.js           # Menu de 4 ações principais
│   │   ├── SOSButton.js            # Botão de emergência
│   │   ├── NavigationCard.js       # Card de navegação
│   │   ├── ReportModal.js          # Modal de reporte de incidentes
│   │   └── ParkingModal.js         # Modal de estacionamentos
│   └── constants/
│       └── theme.js                # Cores, tamanhos e estilos
├── App.js                          # Componente raiz
├── package.json                    # Dependências
└── babel.config.js                 # Configuração Babel
```

## Tecnologias Utilizadas

- **React Native** - Framework principal
- **Expo** - Toolchain e desenvolvimento
- **react-native-maps** - Integração com Google Maps
- **@gorhom/bottom-sheet** - Modais deslizantes
- **react-native-vector-icons** - Biblioteca de ícones
- **React Navigation** - Navegação entre telas
- **react-native-gesture-handler** - Gestos e interações
- **react-native-reanimated** - Animações suaves

## Instalação

### Pré-requisitos

- Node.js (v16 ou superior)
- npm ou yarn
- Expo CLI
- Android Studio (para Android) ou Xcode (para iOS)

### Passo a Passo

1. **Instalar dependências:**

```bash
npm install
```

ou

```bash
yarn install
```

2. **Configurar Google Maps API:**

Para Android, adicione sua chave API no arquivo `android/app/src/main/AndroidManifest.xml`:

```xml
<meta-data
  android:name="com.google.android.geo.API_KEY"
  android:value="SUA_CHAVE_API_AQUI"/>
```

Para iOS, adicione no `ios/YourApp/AppDelegate.m`:

```objc
#import <GoogleMaps/GoogleMaps.h>

[GMSServices provideAPIKey:@"SUA_CHAVE_API_AQUI"];
```

3. **Instalar ícones (somente para bare React Native):**

```bash
npx react-native-asset
```

4. **Executar o app:**

Para Android:
```bash
npm run android
```

Para iOS:
```bash
npm run ios
```

Para desenvolvimento com Expo:
```bash
npm start
```

## Configuração do Ambiente

### Android

1. Instale o Android Studio
2. Configure as variáveis de ambiente ANDROID_HOME
3. Crie um emulador ou conecte um dispositivo físico

### iOS (macOS apenas)

1. Instale o Xcode
2. Instale CocoaPods: `sudo gem install cocoapods`
3. Execute `cd ios && pod install`
4. Abra o simulador ou conecte um dispositivo

## Customização

### Cores e Tema

Edite o arquivo `src/constants/theme.js` para personalizar:

- Cores principais
- Tamanhos de fonte
- Espaçamentos
- Sombras
- Border radius

### Dados Mock

Os dados de estacionamentos estão mockados em `src/components/ParkingModal.js`. Substitua pela integração com sua API.

## TODOs para Integração Backend

O código frontend está preparado para integração. Implemente as seguintes funcionalidades:

1. **Heatmap de Risco:**
   - Buscar dados de incidentes da API
   - Integrar com a camada de heatmap do Google Maps
   - Atualização em tempo real

2. **Sistema de Reportes:**
   - Endpoint para envio de reportes
   - Upload de fotos/vídeos
   - Geolocalização automática

3. **Navegação Segura:**
   - Algoritmo de roteamento considerando áreas de risco
   - Integração com Google Directions API
   - Atualização de rotas em tempo real

4. **Estacionamentos:**
   - API de busca de estacionamentos próximos
   - Sistema de avaliação de segurança
   - Informações em tempo real de vagas

5. **Autenticação:**
   - Sistema de login/cadastro
   - Perfil do usuário
   - Histórico de reportes

6. **SOS:**
   - Integração com serviços de emergência
   - Notificação de contatos de emergência
   - Compartilhamento de localização

## Melhorias Futuras

- [ ] Sistema de notificações push
- [ ] Chat entre usuários "Guardiões"
- [ ] Modo offline com cache de mapas
- [ ] Histórico de navegações
- [ ] Sistema de pontos/gamificação
- [ ] Integração com redes sociais
- [ ] Dark mode
- [ ] Múltiplos idiomas (i18n)

## Licença

Este projeto é um boilerplate e pode ser usado livremente para desenvolvimento.

## Suporte

Para dúvidas e suporte, consulte a documentação oficial:
- [React Native](https://reactnative.dev/)
- [Expo](https://docs.expo.dev/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [Gorhom Bottom Sheet](https://gorhom.github.io/react-native-bottom-sheet/)
