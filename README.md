# NOVA Sovereign Ecosystem

**NOVA** é a especificação inicial de um ativo digital de utilidade para conectar aplicações, serviços e experiências digitais do ecossistema Impulso Digital.

> **Status: protótipo de engenharia. Não é uma oferta, recomendação de investimento ou token pronto para implantação.**
>
> O contrato e os testes deste repositório destinam-se exclusivamente a desenvolvimento local e testnets. Nenhuma implantação financeira está autorizada por este pacote.

## Objetivos da versão 0.1

- Token fungível compatível com ERC-20.
- Oferta fixa de 1.000.000.000 NOVA (18 casas decimais).
- Sem função de mint após a criação.
- Sem taxa de transferência, blacklist, pausa ou proxy atualizável.
- Endereço de tesouraria informado explicitamente no construtor.
- Testes automatizados e CI.
- Nenhuma chave privada, seed phrase ou segredo no repositório.

## Arquitetura

- Solidity `0.8.24`
- OpenZeppelin Contracts `5.4.0`
- Hardhat `2.26.3`
- Ethers `6`
- Rede-alvo candidata: Base; validação inicial em Base Sepolia.
- O contrato é EVM-portável. A escolha final da rede depende de análise técnica, custos, disponibilidade e conformidade.

## Estrutura

```text
contracts/NOVAToken.sol
test/NOVAToken.test.js
scripts/compile.js
docs/ARCHITECTURE.md
docs/TOKENOMICS.md
docs/GOVERNANCE.md
docs/ROADMAP.md
docs/SECURITY_MODEL.md
audit/SECURITY_CHECKLIST.md
.github/workflows/solidity-ci.yml
```

## Requisitos

- Node.js 20+
- npm 10+

## Instalação e testes locais

```bash
npm install
npm run compile
npm test
npm run test:coverage
```

Para uma primeira instalação sem `package-lock.json`, use `npm install` e versione o lockfile gerado.

## Contrato

O construtor recebe um endereço `initialTreasury` não nulo e cria toda a oferta nesse endereço. A distribuição posterior deve ocorrer apenas após aprovação institucional, revisão jurídica e definição pública das carteiras e controles operacionais.

**Não use uma carteira pessoal como tesouraria de produção.** Para qualquer implantação futura, considere multisig, segregação de funções, procedimentos de recuperação e revisão independente.

## Tokenomics proposta, ainda não executada

A alocação indicativa está em `docs/TOKENOMICS.md`. Ela não é implementada pelo contrato v0.1 e não representa reserva, promessa, direito econômico ou distribuição já realizada.

## Limites conhecidos

- O ticker `NOVA` é provisório e pode conflitar com ativos ou marcas existentes.
- Não foi realizada busca jurídica de marca nem parecer regulatório.
- Testes automatizados não equivalem a auditoria independente.
- O pacote não inclui DEX, pool de liquidez, staking, bridge, governança on-chain ou venda pública.
- O contrato não comprova vínculo societário nem concede dividendos ou participação na Impulso Digital.

## Segurança

Leia `SECURITY.md` e `docs/SECURITY_MODEL.md`. Vulnerabilidades devem ser reportadas de forma privada, sem publicar detalhes exploráveis antes da correção.

## Licença

MIT. Consulte `LICENSE`.

## Engenharia e manutenção

Consulte o [baseline de engenharia](docs/ENGINEERING_BASELINE.md) para maturidade observada, arquitetura verificável, plano de validação, segurança e critérios de release.

## Governança e manutenção

- [Baseline de engenharia](docs/ENGINEERING_BASELINE.md)
- [Como contribuir](CONTRIBUTING.md)
- [Política de segurança](SECURITY.md)
- [Histórico de alterações](CHANGELOG.md)
- [Como citar este projeto](CITATION.cff)
- [Validação documental no GitHub Actions](.github/workflows/docs-validation.yml)

A maturidade e as capacidades descritas devem corresponder ao código e às evidências disponíveis. Consulte o baseline antes de reproduzir, integrar ou divulgar resultados.
