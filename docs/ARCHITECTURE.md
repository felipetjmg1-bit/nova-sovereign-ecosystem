# NOVA Architecture v0.1

## Scope

NOVA v0.1 is a fungible ERC-20 token contract on an EVM-compatible chain. Base is the candidate deployment network; Base Sepolia is the candidate test network. The contract itself is chain-agnostic.

## Contract properties

- Name: NOVA
- Symbol: NOVA (provisional; collision checks required)
- Decimals: 18
- Maximum supply: 1,000,000,000 NOVA
- Initial recipient: constructor argument `initialTreasury`
- Minting after construction: none
- Admin / owner role: none
- Upgradeability: none
- Transfer fee: none
- Blacklist / arbitrary freeze: none
- Pause: none

## Initial supply custody

The full supply is minted to one constructor-supplied treasury address. This is intentionally explicit, but it creates concentration and key-management risk. Before any production deployment, the treasury custody design must be approved. A multisig or audited custody arrangement may be appropriate. The contract does not enforce tokenomics allocations or vesting in v0.1.

## Ecosystem integration

Applications should integrate through standard ERC-20 interfaces and must not treat token balance as proof of identity, accreditation, employment, equity, or entitlement to financial returns.

Potential utility integrations (not implemented):
- payment for eligible digital services;
- educational rewards with transparent eligibility rules;
- access credits for AI services;
- community participation mechanisms.

Off-chain services must not custody user private keys. Avoid putting personal or sensitive data on-chain.

## Trust boundaries

- User wallets sign their own transactions.
- The contract has no privileged post-deployment administrator.
- Frontends and APIs are untrusted presentation/integration layers.
- Token holders bear ordinary blockchain transaction and wallet risks.
