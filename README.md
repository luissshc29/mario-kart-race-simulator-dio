# 🍄 Mario Kart Race Battles Simulator 🍌

Um simulador de batalhas de corrida inspirado em Mario Kart, usando Node.js <img src="https://img.shields.io/badge/--%23339933?style=flat&logo=node.js&logoColor=white" /> e Javascript <img src="https://img.shields.io/badge/--%23F7DF1E?style=flat&logo=javascript&logoColor=000" /> onde cada bloco de corrida traz um desafio diferente: velocidade, manobrabilidade ou poder! Escolha seu personagem e prepare-se para correr, lutar e vencer!

> 🛠️ Desenvolvido por **Luis Henrique**

---

## 🎮 Demonstração

> Escolha seu personagem, enfrente oponentes aleatórios e ganhe pontos em blocos de **corrida reta**, **curvas** e **batalhas**!

### Exemplo de Execução:

```bash

🍄  Welcome  to  Mario  Kart  Race  Battles  Simulator!  🍌

Prepare  to  select  your  character!

1  -  🔴  Mario
2  -  👑  Princess  Peach
3  -  🦎  Yoshi
4  -  🐲  Bowser
5  -  🟢  Luigi
6  -  🍌  Donkey  Kong
> 1

Welcome,  🔴  Mario!

Your  opponent  will  be  🍌  Donkey  Kong!

🚦  The  race  will  start  now  🚥

...

```

---

## 🧬 Personagens e Atributos

Cada personagem tem 3 atributos:

- 🏁 **Speed** – Velocidade em blocos retos

- 🕹️ **Handling** – Controle em curvas

- 💥 **Power** – Força em batalhas

| ID  | Personagem     |                                                                                                                                                                                                                       | Speed 💨 | Handling 🎮 | Power 🔥 |
| --- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------- | -------- |
| 1   | Mario          | <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExaW01cmhoN285eXB5NnQwZHNyYTltZ3g1ZnVzdmE4bHFhNTB2ZzNvcSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/10RgZyfaX0HBSg/giphy.gif" alt="Mario" width="40"/>         | 4        | 3           | 3        |
| 2   | Princess Peach | <img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExc3dkdm1jdGc5aTI3emh1OG95NndlaWNvZDV1enJiN2tucTZ4eXIyaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/l7XagHmxiqoTu/giphy.gif" alt="Princess Peach" width="40"/> | 3        | 4           | 2        |
| 3   | Yoshi          | <img src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExOXhmMWFoY2Z3aWo5YTY5dGQzaHZkNDVwZ2hoeHdmeG1qeWd1bjA1dCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/NPnCksChNWPn2/giphy.gif" alt="Yoshi" width="45"/>          | 2        | 4           | 3        |
| 4   | Bowser         | <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExN2VpaTN5eWVraXRmMXByZzVjOHF1dDFlcWZ4bTBoZXgydGxmc2JnZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/PEG26dtbtF10k/giphy.gif" alt="Bowser" width="45"/>         | 5        | 2           | 5        |
| 5   | Luigi          | <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExZjZvbmF3ODZtZTdzeHJpeWtmM2luajhvenBqMGtkaTQ4a2JqZGVjaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/12sIqAzCGEDLSE/giphy.gif" alt="Luigi" width="45"/>         | 3        | 4           | 4        |
| 6   | Donkey Kong    | <img src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzdid2EyejZsNGpsZDNkMGRxd2F4bHdueXpwcjNlajB6d3dqOXAzYyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/p5yoOL4u4Rv4Q/giphy.gif" alt="Donkey Kong" width="45"/>    | 2        | 2           | 5        |

> 💡 **Dica:** Escolha com sabedoria baseado no seu estilo de jogo!

---

## 🗺️ Tipos de Blocos de Corrida

Durante a corrida, 5 blocos são sorteados aleatoriamente. Eles podem ser:

| Tipo de Bloco | Emoji | Atributo Usado | Descrição                           |
| ------------- | ----- | -------------- | ----------------------------------- |
| Corrida Reta  | 🛣️    | Speed          | Quem for mais rápido ganha o ponto. |
| Curva         | 🏞️    | Handling       | Quem manobrar melhor leva vantagem. |
| Batalha       | 💥    | Power          | Um embate direto com penalidades!   |

---

## 📦 Instalação e Execução

### 1. Clone o repositório

```bash
git  clone  https://github.com/luissshc29/mario-kart-race-simulator-dio.git

cd  mario-kart-race-simulator-dio

```

### 2. Instale os requisitos (Node.js v18+)

> Esse projeto não possui dependências externas

### 3. Rode o simulador

```bash

npm  start

```

---

## 🎲 Mecânica do Jogo

Cada bloco:

- Sorteia o tipo de desafio (reta, curva ou batalha)

- Jogador e oponente rolam o dado (🎲 de 1 a 6)

- Soma-se o valor do dado ao atributo correspondente

- Quem tiver maior pontuação vence o bloco (ganha 1 ponto)

- Em batalhas, o perdedor ainda **perde 1 ponto**!

Após 5 blocos:

- Quem tiver mais pontos vence 🏆

---

## 👨‍💻 Autor

Feito por **Luis Henrique**

🔗 [Portfólio](https://luishenrique-dev.com.br)

🐙 [GitHub](https://github.com/luissshc29)

---

## ⚠️ Aviso

Este projeto é apenas uma simulação inspirada na franquia **Mario Kart** da Nintendo.

**Não possui fins comerciais** e **não utiliza recursos protegidos** da marca.
