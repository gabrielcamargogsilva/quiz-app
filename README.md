# 🏆 Quiz App - Gabriel Camargo Gonçalves Silva

> Status do Projeto: Em desenvolvimento 🚧

---

### 📑 Tabela de Conteúdos
* [Descrição do Projeto](#descrição-do-projeto)
* [Demonstração da Aplicação](#demonstração-da-aplicação)
* [Funcionalidades](#-funcionalidades)
* [Tecnologias Utilizadas](#️-tecnologias-utilizadas)
* [Como Rodar o Projeto Localmente](#️-como-rodar-o-projeto-localmente)
* [Funcionalidade Adicional](#-funcionalidade-adicional)
* [Autor](#-autor)

---

### 📖 Descrição do Projeto
<p align="center">
Este é um aplicativo de Quiz multiplataforma desenvolvido em **React Native** com **Expo**.  
O app conta com sistema de perguntas embaralhadas, feedback sonoro, timer regressivo, cálculo de pontuação, ranking com recorde salvo em **AsyncStorage** e uma tela inicial interativa.  
É parte do meu aprendizado em desenvolvimento mobile.
</p>

---

### 🎥 Demonstração da Aplicação
<p align="center">
  <img src="assets/images/Aplicacao.mp4.gif" alt="Demonstração do App" width="300"/>
</p>

---

### 🚀 Funcionalidades

- **Quiz Interativo:** Perguntas embaralhadas a cada rodada.
- **Feedback Sonoro:** Áudio de acerto (`correct.wav`) e erro (`incorrect.wav`).
- **Timer Regressivo:** Cada questão tem tempo limitado (15 segundos).
- **Placar e Recorde:** Pontuação salva no dispositivo usando `AsyncStorage`.
- **Tela Inicial:** Botão para iniciar o quiz.
- **Tela de Resultados:** Mostra desempenho, recorde e opções de jogar novamente ou voltar à Home.
- **Funcionalidade Adicional:** *Embaralhamento de perguntas e persistência de High Score*.

---

### 🛠️ Tecnologias Utilizadas

- **[React Native](https://reactnative.dev/)**
- **[Expo](https://expo.dev/)**
- **[TypeScript](https://www.typescriptlang.org/)**
- **[AsyncStorage](https://react-native-async-storage.github.io/async-storage/)**
- **[Expo AV (Áudio)](https://docs.expo.dev/versions/latest/sdk/av/)**

---

### ⚙️ Como Rodar o Projeto Localmente

```bash
# 1. Clone o repositório
$ git clone https://github.com/gabrielcamargogsilva/quiz-app.git

# 2. Acesse o diretório
$ cd quiz-app

# 3. Instale as dependências
$ npm install
# ou
$ yarn install

# 4. Inicie o servidor de desenvolvimento
$ npm start
```

Após executar `npm start`, pressione `w` para abrir no navegador ou escaneie o QR Code com o app **Expo Go** no celular.

---

## ✨ Funcionalidade Adicional: Ranking com High Score Persistente

### Descrição
O aplicativo salva a maior pontuação já atingida pelo jogador no **AsyncStorage**, garantindo que o recorde não seja perdido ao fechar o app.

### Desafios e Aprendizados
Para implementar essa funcionalidade, foi necessário aprender sobre **armazenamento local com AsyncStorage** e boas práticas de manipulação de estado no React Native, além do uso de efeitos (`useEffect`) para carregar e salvar dados.

### Demonstração
<p align="center">
  <img src="assets/images/Demonstracao.png" alt="Tela de High Score" width="300"/>
</p>

---

### 👨‍💻 Autor

Desenvolvido por **Gabriel Camargo Gonçalves Silva**.  
Sob a orientação do **Prof. Rafael Ribas**.
