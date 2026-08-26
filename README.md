# Dra. Adélia Paula Barros — Site Institucional

Aplicação Next.js 14 (App Router) + React + TypeScript + Tailwind CSS +
Framer Motion + Three.js / React Three Fiber + drei.

## ⚠️ Status deste código — leia antes de rodar

Este projeto foi escrito num ambiente sem acesso à internet e sem Node/npm
instalados — não foi possível rodar `npm install` nem `npm run build` para
validar a compilação real. O que **foi** feito para reduzir o risco de
erros:

- Toda a sintaxe TypeScript/TSX foi checada com o compilador `tsc` real
  (usando stubs de tipos para os pacotes, já que eles não podiam ser
  baixados) — sem erros de sintaxe.
- A matemática de posicionamento dos dentes na arcada (curva, ângulos,
  simetria) foi validada isoladamente em Node contra uma reimplementação
  mínima da API do Three.js usada — sem NaN, arco simétrico confirmado.
- Todo import local foi conferido contra os arquivos reais do projeto.

O que **não** foi possível verificar aqui: compatibilidade exata de
versões entre `@react-three/fiber`, `@react-three/drei` e `three`, nem o
resultado visual real da cena 3D. Rode `npm run build` localmente antes
de considerar o projeto pronto para produção — é o primeiro passo abaixo.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Se `npm install` reclamar de conflito de peer dependencies entre
`@react-three/fiber`/`@react-three/drei` e a versão do `react`/`three`,
rode com `--legacy-peer-deps` ou ajuste as versões em `package.json` para
as mais recentes compatíveis entre si (essas três bibliotecas evoluem
rápido e às vezes exigem combinações específicas de versão).

## Build de produção

```bash
npm run build
npm run start
```

Corrija qualquer erro de TypeScript ou de import que o build apontar —
como explicado acima, isso não pôde ser testado neste ambiente.

## Deploy na Vercel

1. Suba este projeto para um repositório no GitHub/GitLab/Bitbucket.
2. Em https://vercel.com, clique em "New Project" e importe o repositório.
3. A Vercel detecta Next.js automaticamente — não é necessário configurar
   build command nem output directory manualmente.
4. Deploy.

Não há variáveis de ambiente obrigatórias — todos os dados (WhatsApp,
Instagram, Google Maps) estão em `lib/whatsapp.ts` como constantes.

## Estrutura

```
app/
  layout.tsx        — fontes (Fraunces/Inter/Space Mono) + metadata
  page.tsx           — composição da home, header, menu, scroll progress
  globals.css        — tokens CSS base + Tailwind
components/
  ui/
    button.tsx              — botão no padrão shadcn (cva)
    aurora-background.tsx   — Aurora adaptado à paleta, usado só na seção de Ortodontia
  layout/
    Header.tsx, MobileMenu.tsx, Footer.tsx
  sections/
    Hero.tsx, About.tsx, OrthodonticsExperience.tsx,
    Treatments.tsx, Approach.tsx, Location.tsx, Contact.tsx
  three/
    DentalArchScene.tsx   — Canvas R3F, câmera cinematográfica, luzes
    ToothArch.tsx          — arcada com 14 dentes individualizados, gengiva, interação
    toothGeometry.ts       — perfis/curva/posicionamento (lógica pura, testável)
lib/
  utils.ts      — helper cn (padrão shadcn)
  whatsapp.ts   — número, mensagens contextuais, Instagram, Google Maps
public/images/  — as duas fotos reais da Dra. Adélia fornecidas
```

## Sobre o elemento 3D

Não havia modelo `.glb`/`.gltf` disponível, então a arcada é gerada
proceduralmente: 14 dentes (incisivos, caninos, pré-molares, molares)
com perfis anatômicos individuais (via `THREE.LatheGeometry`, não
primitivas genéricas), posicionados ao longo de uma curva de arco real,
mais uma faixa de gengiva. Para trocar por um modelo real depois, o
componente já está estruturado em `DentalArchScene.tsx` — troque o
conteúdo de `ToothArch.tsx` por um `<primitive object={gltf.scene} />`
carregado via `useGLTF` do drei.

Interação: arraste (mouse/touch) para rotacionar, scroll da seção
controla a aproximação inicial da câmera e uma rotação sutil adicional,
hover/clique em cada dente mostra um rótulo anatômico (incisivo, canino,
pré-molar, molar) via `<Html>` do drei.

## O que foi conscientemente deixado de fora

Para manter o escopo confiável dado que não pude testar a compilação:
cursor customizado no desktop, magnetic buttons, scroll horizontal, e
vinhetas 3D extras (dente isolado, bracket, fio animado) mencionadas como
"se fizer sentido" no briefing. A base está pronta para adicionar
qualquer um desses depois.
