# Requiem
A test project about interface design, UI/UX and web development, focused on front-end.
Inspired by Mahouka.

Acervo interativo de física em HTML, CSS e JavaScript, sem dependências de execução.

Para experimentar todos os fluxos localmente, execute na raiz do repositório:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abra [http://localhost:8000](http://localhost:8000). A pasta `dist` também pode ser publicada em hospedagem estática com HTTPS.

A página de acesso cria perfis no armazenamento do navegador, deriva as senhas com PBKDF2 e usa um código de recuperação exibido no cadastro. Cada redefinição gera um novo código. Os perfis são locais, independentes da autenticação da hospedagem, e o acervo é acessível sem um perfil do Requiem.

Os créditos dos retratos e referências estão ao final dos perfis dos cientistas.

Feito com a ajuda do ChatGPT e Codex.
