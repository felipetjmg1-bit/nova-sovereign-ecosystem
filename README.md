# NOVA Sovereign Ecosystem

**NOVA** is a TON-native fungible token project. The selected production architecture is a Jetton implementing the TON fungible-token interfaces (TEP-74), with metadata following TEP-64.

> **Status: migration in progress. No NOVA Jetton has been deployed.**
>
> The active target is TON only. The previous ERC-20/Base prototype is retained in this repository as historical engineering material and is not the selected product architecture. Do not deploy or market it as the current NOVA token.

## Approved token parameters

- Name: NOVA
- Symbol: NOVA (subject to ticker/brand collision review)
- Network: TON
- Token interface: Jetton (TEP-74)
- Metadata: TEP-64
- Initial and maximum supply: 1,000,000,000 NOVA
- Decimals: 9
- Supply policy: fixed; no post-deployment minting
- Initial recipient: to be selected and verified before testnet deployment
- Production network: TON Mainnet, only after local and Testnet validation

The raw on-chain supply for 1,000,000,000 tokens at 9 decimals is 1,000,000,000,000,000,000 indivisible units.

## Security and deployment policy

1. Implement and test locally before any network deployment.
2. Deploy to TON Testnet with a separate test wallet and test funds.
3. Verify TEP-74 getters, TEP-64 metadata, wallet derivation, transfers, notifications, and fixed-supply behavior.
4. Confirm the initial recipient address and metadata through an independent review.
5. Deploy to Mainnet only after explicit owner approval in TON Connect.
6. Never request or store a seed phrase or private key in this repository, chat, CI, or scripts.

A fixed supply must be enforced by the deployed contract, not merely described in documentation. The production master must report `mintable = 0` after the complete initial supply has been minted, and there must be no reachable mint path or upgrade mechanism capable of increasing supply.

## Migration documents

- [TON Jetton specification](docs/TON_JETTON_SPEC.md)
- [TON migration and security test plan](docs/TON_MIGRATION_TEST_PLAN.md)

## Historical prototype

The former Solidity ERC-20 prototype is retained for audit history only. It is not TON-compatible and must not be used to represent the selected NOVA asset.

## Important limitations

- No Jetton master address exists yet.
- No Testnet or Mainnet deployment has been performed.
- No liquidity pool, exchange listing, market price, staking, bridge, or public sale exists.
- The NOVA ticker and brand require collision and legal review.
- Automated tests do not replace independent smart-contract review.
