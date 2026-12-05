# Configuração obrigatória do GitHub Pages

O workflow `.github/workflows/pages.yml` publica o site usando o ambiente GitHub Pages. A automação não deve criar nem alterar configurações administrativas do repositório: o token do workflow não possui essa autorização neste projeto.

## Configuração inicial (uma única vez)

1. Abra o repositório `felipetjmg1-bit/nova-sovereign-ecosystem`.
2. Entre em **Settings → Pages**.
3. Em **Build and deployment**, selecione **GitHub Actions** como Source.
4. Salve a configuração.
5. Execute novamente o workflow **Deploy NOVA project page** em **Actions → Deploy NOVA project page → Run workflow**.

O workflow já declara as permissões mínimas de publicação (`pages: write` e `id-token: write`). A opção `enablement: false` impede que a action tente criar/configurar o site por uma API administrativa que retorna `Resource not accessible by integration`.

## Diagnóstico

O erro registrado em 05/12/2026 ocorreu em `actions/configure-pages@v5`: a consulta ao site retornou 404 e a tentativa automática de criação foi recusada por falta de permissão. Os testes do contrato passaram; a publicação do Pages ficou bloqueada pela configuração inicial do repositório.

Não adicione tokens pessoais ou segredos ao workflow para contornar essa configuração. Use a permissão nativa do GitHub Pages.
