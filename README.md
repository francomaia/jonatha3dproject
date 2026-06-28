# Edifício 3D — Visualização 360°

Projeto web **3D interativo** que reconstrói fielmente a fachada de uma
edificação comercial/residencial de **3 pavimentos** em um ambiente urbano,
permitindo navegação **360°** com rotação, zoom e pan suaves.

Construído com **React Three Fiber** (Three.js) + **drei** + **Vite**.

> O modelo reproduz a fachada da imagem de referência: térreo branco com faixa
> vermelha, portas de enrolar, pavimentos superiores cinza grafite com janelas/
> venezianas, marquises escuras, platibanda alta e a placa vertical vermelha à
> direita.

---

## ✨ Recursos

- **Modelo 3D fiel à referência**
  - Térreo comercial branco com **faixa vermelha** fina superior
  - Duas **portas metálicas de enrolar** cinza + **porta lateral escura** com treliça
  - Grande **letreiro/marquise branca** horizontal projetada à frente
  - Dois pavimentos superiores em **parede cinza grafite texturizada (reboco)**
  - **Janelas brancas com venezianas** (abertas e fechadas) e **portas escuras centrais**
  - **Marquises retas escuras** projetando-se da fachada, com mãos-francesas
  - **Platibanda alta** + **cobertura escura** avançando na frente e laterais
  - **Placa vertical externa** à direita: poste vermelho + painel retangular vermelho
  - Calçada em piso **cerâmico/terracota**, **meio-fio**, **rua asfaltada** e
    **faixa de pedestre** parcialmente visível
  - **Céu azul com nuvens** e horizonte aberto
- **Navegação 360°** com `OrbitControls` — funciona em **desktop e mobile**
  (mouse, scroll e toque/pinça)
- **Iluminação natural realista**: sol lateral direcional com **sombras suaves**,
  luz hemisférica, ambiente e *contact shadows*
- **Botões de câmera** com transições suaves animadas:
  - Vista **Frontal**
  - Vista **Lateral Direita**
  - Vista **Superior**
  - Vista **360° Livre** (rotação automática)
  - **Resetar Câmera**
- **Texturas procedurais** geradas em runtime (reboco, ranhuras das portas,
  venezianas, treliça, cerâmica, asfalto, nuvens) — **sem dependências de
  assets externos**, tudo roda offline.

---

## 🚀 Instalação e execução

Requisitos: **Node.js 18+** (testado com Node 20/22).

```bash
# 1. instalar as dependências
npm install

# 2. rodar em modo desenvolvimento (abre em http://localhost:5173)
npm run dev

# 3. gerar build de produção
npm run build

# 4. pré-visualizar o build de produção
npm run preview
```

---

## 🕹️ Controles

| Ação              | Desktop                 | Mobile              |
| ----------------- | ----------------------- | ------------------- |
| Girar (orbitar)   | Arrastar com o mouse    | 1 dedo              |
| Zoom              | Scroll do mouse         | Pinça (2 dedos)     |
| Mover (pan)       | Botão direito / Ctrl    | 2 dedos             |
| Vistas / Reset    | Botões na barra inferior| Botões na barra     |

---

## 🗂️ Estrutura do projeto

```
.
├── index.html
├── package.json
├── vite.config.js
└── src
    ├── main.jsx                # ponto de entrada React
    ├── App.jsx                 # Canvas + overlay de UI + estado de câmera
    ├── styles.css              # estilos da interface (overlay/botões)
    ├── scene
    │   ├── config.js           # dimensões, paleta e presets de câmera
    │   └── textures.js         # texturas procedurais (canvas → CanvasTexture)
    └── components
        ├── Scene.jsx           # monta o mundo 3D (luzes, chão, prédio, controles)
        ├── Lights.jsx          # iluminação natural + sol/sombras
        ├── SkyClouds.jsx       # céu + nuvens
        ├── Ground.jsx          # calçada, meio-fio, rua e faixa de pedestre
        ├── PoleSign.jsx        # placa vertical vermelha
        ├── CameraRig.jsx       # animação suave entre as vistas
        ├── ViewControls.jsx    # botões/HUD da interface
        └── building
            ├── Building.jsx    # composição geral da edificação
            ├── Window.jsx      # janela + venezianas
            ├── Doors.jsx       # porta de enrolar + porta de treliça
            └── Marquee.jsx     # marquises/lajes projetadas
```

### Como ajustar o modelo

Quase toda a geometria é parametrizada em **`src/scene/config.js`**:

- `COLORS` — paleta de cores de todos os materiais
- `B` — dimensões e alturas de cada volume (térreo, faixas, pavimentos,
  marquises, platibanda, cobertura)
- `VIEWS` — posições/alvos de câmera de cada botão de vista

Alterando esses valores você reposiciona volumes, muda proporções ou cores sem
mexer nos componentes.

---

## 🧰 Stack

- [React 18](https://react.dev/)
- [Three.js](https://threejs.org/)
- [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)
- [@react-three/drei](https://github.com/pmndrs/drei)
- [Vite](https://vitejs.dev/)
