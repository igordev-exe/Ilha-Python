# Trilha Python

Site gamificado para aprender Python do zero, com uma ilha 3D para explorar: cada lição desbrava a névoa e acende o acampamento do mundo.
Tudo é estático (HTML, CSS e JavaScript puros): o Python roda no navegador via Pyodide.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie esta pasta inteira para a branch `main`.
2. No repositório, abra **Settings → Pages** e, em **Source**, escolha **GitHub Actions**.
3. O workflow `.github/workflows/pages.yml` publica a pasta `site/` a cada push. O endereço aparece na aba **Actions** e em **Settings → Pages**.

## Rodar no computador

```
py -m http.server 8771 --directory site
```

Depois abra http://localhost:8771. Abrir o `index.html` direto (file://) não funciona por causa do worker do Python.

## O que só funciona no claude.ai

O ranking entre amigos, a sincronização do progresso na conta e a tutora com IA usam recursos do claude.ai.
No GitHub Pages o resto funciona normalmente e o progresso fica salvo no navegador de cada pessoa.

## Créditos dos modelos

- KayKit Forest Nature Pack (CC0, Kay Lousberg)
- Stylized Tropical Island Nature Pack, amostra grátis (Zenthrall Games)
- Low-Poly Lakeside Campsite Kit (CC0, Code-Built Props)
- Sons ambientes de uso livre; personagem da jiboia e artes do Diário fornecidos pelo autor do projeto

Veja `AGENTS.md` para a estrutura do código.
