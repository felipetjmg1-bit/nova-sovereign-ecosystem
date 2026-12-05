# NOVA TON Jetton Specification

**Status:** approved design baseline; implementation and independent review pending.

## 1. Scope

Implement NOVA as a TON-native Jetton. The previous ERC-20/Base prototype is historical only and is not part of the active architecture.

## 2. Immutable token parameters

| Field | Value |
|---|---|
| Name | NOVA |
| Symbol | NOVA |
| Network | TON |
| Interface | TEP-74 |
| Metadata | TEP-64 |
| Decimals | 9 |
| Initial supply | 1,000,000,000 NOVA |
| Maximum supply | 1,000,000,000 NOVA |
| Post-deployment minting | Disabled |
| Upgradeability | None in production |
| Fee/tax | None |
| Transfer blacklist | None |

The initial supply in base units is 10^18.

## 3. Contract architecture

Use the current TON-recommended Jetton implementation after comparing its code, interface compatibility, maintenance status, and security properties. TON documentation identifies Jetton master and per-owner Jetton wallet contracts as the standard architecture. The master exposes total supply, mintability, metadata, wallet code, and wallet-address derivation.

The master must:
- expose the TEP-74 `get_jetton_data()` and `get_wallet_address()` methods;
- use TEP-64 metadata;
- mint the complete initial supply only to the explicitly approved initial recipient;
- permanently disable minting after initial issuance;
- expose no owner-controlled mint, upgrade, tax, blacklist, or pause path in the final immutable deployment;
- preserve standard transfer, notification, excess, and burn behavior required by the selected implementation.

Each holder uses the Jetton wallet derived for their TON owner address by the master contract. A Jetton wallet is distinct from the user's ordinary TON wallet.

## 4. Fixed-supply invariant

At the end of initial issuance:
- `total_supply == 1_000_000_000 * 10^9` base units;
- `mintable == 0`;
- no message or administrative path can increase total supply;
- ordinary transfers do not change total supply.

Burning, if supported by the chosen standard implementation, may reduce circulating total supply. It must never enable re-minting.

## 5. Initial recipient and custody

The initial recipient is intentionally unset. Before Testnet deployment, record and independently verify the intended TON address. For Mainnet, consider a multisig or other institutional custody arrangement rather than a personal hot wallet. Never put secrets in source control or CI.

## 6. Metadata

Publish immutable or content-addressed metadata where practical. Include name, symbol, decimals, description, and a reviewed project image. Verify metadata rendering in target wallets and explorers before Mainnet.

## 7. Explicit non-goals

This specification does not create a DEX pool, guarantee liquidity, establish a market price, promise returns, create staking rewards, or provide a listing. Each requires separate technical, legal, and operational review.
