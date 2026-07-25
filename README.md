# Física-λ — site (Caciano Soares)

Site de página única feito **por cima da arte original em PDF** (convertida em
imagem de fundo). Nenhum texto foi redesenhado: os 14 botões e o ícone do
Instagram são elementos HTML transparentes posicionados exatamente sobre as
palavras/frases já desenhadas dentro de cada balão (pílula) da imagem.

## Estrutura

```
index.html      → estrutura da página e os 15 links (14 botões + Instagram)
style.css       → posicionamento responsivo (baseado em aspect-ratio) e estados de hover/foco
script.js       → pequeno reforço progressivo (rolagem suave); o site funciona sem ele
assets/
  hero.jpg       → 1ª página do PDF (topo: título + 4 categorias)
  conteudo.jpg   → 2ª página do PDF (10 seções de conteúdo)
```

## Os 14 botões (texto inscrito em figura fechada)

**Topo (hero)**
1. Mecânica
2. Termodinâmica
3. Eletromagnetismo
4. Ondas, Ótica e Moderna

**Conteúdo**
5. Livros
6. Física da Pós-graduação
7. Exercícios resolvidos
8. Exercícios propostos
9. Provas e concursos diversos
10. Você sabia !?
11. Artigos científicos
12. A física do dia a dia
13. Física no laboratório
14. Simulação computacional

+ Ícone do Instagram (@caciano_198), no canto superior direito do topo.

## Como funciona a responsividade

Cada seção (`hero-inner`, `conteudo-inner`) trava a proporção exata da
imagem original com `aspect-ratio`. Como os botões são posicionados em
**porcentagem** (`left`, `top`, `width`, `height`), eles acompanham a imagem
perfeitamente em qualquer largura de tela — celular, tablet ou desktop —
sem nunca desalinhar do desenho.

## Links atuais (ajuste quando tiver os destinos definitivos)

- Os 4 botões do topo rolam até a seção de conteúdo (`#conteudo`), pois a
  arte original não separa uma página por categoria.
- Os 10 cartões de conteúdo abrem um e-mail (`mailto:`) para
  `cacianosoares@yahoo.com.br` com o assunto já preenchido.
- O ícone do Instagram abre `https://www.instagram.com/caciano_198`.

Para trocar qualquer destino, edite o atributo `href` do botão
correspondente em `index.html` — o texto e a posição não precisam mudar.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie estes arquivos (mantendo a pasta
   `assets/` junto com `index.html`).
2. Em **Settings → Pages**, escolha a branch principal e a pasta raiz (`/`).
3. O site fica disponível em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.

## Rodar localmente

Basta abrir `index.html` no navegador, ou rodar um servidor simples:

```bash
python3 -m http.server 8000
```

e acessar `http://localhost:8000`.
