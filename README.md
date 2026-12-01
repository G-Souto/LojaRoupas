# 🛍️ LojaRoupas — Home de e-commerce de moda

Estudo de layout que recria a **página inicial de uma loja de roupas** (inspirada na Bershka) com **Next.js 16**, **React 19** e **Tailwind CSS 4**. O foco do projeto é praticar componentes visuais, otimização de imagens e efeitos de interação com classes utilitárias.

> Projeto de estudo, sem fins comerciais. Marca e imagens pertencem aos seus respectivos donos.

---

## ✨ O que tem na página

- Banners de categoria (**Women / Men**) lado a lado
- Efeito de **zoom suave no hover** (`group-hover:scale-105` + `transition-transform`)
- **Gradiente sobre a imagem** para dar contraste ao texto
- Imagens remotas otimizadas com o componente **`next/image`** (`priority` para o conteúdo acima da dobra)

---

## 🛠️ Tecnologias

- **Next.js 16** (App Router)
- **React 19** com **React Compiler**
- **TypeScript**
- **Tailwind CSS 4**
- **ESLint** (`eslint-config-next`)

---

## 📁 Estrutura

```text
src/app/
├── layout.tsx    # Layout raiz e fontes
├── page.tsx      # Home com os banners
└── globals.css   # Tailwind
next.config.ts    # Domínios liberados para next/image
```

---

## ▶️ Como rodar

```bash
git clone https://github.com/G-Souto/LojaRoupas.git
cd LojaRoupas
npm install
npm run dev
```

Acesse **http://localhost:3000**.

---

## 🗺️ Próximos passos

- [ ] Header com menu e busca
- [ ] Vitrine de produtos com filtros por categoria
- [ ] Página de produto e carrinho
- [ ] Layout responsivo para celular

---

## 👨‍💻 Autor

**Gustavo Souto de Melo** — [LinkedIn](https://www.linkedin.com/in/gustavo-souto-melo) · [GitHub](https://github.com/G-Souto)
