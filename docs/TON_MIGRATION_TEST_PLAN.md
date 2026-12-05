# NOVA TON Migration and Security Test Plan

**Status:** required gates; not yet executed.

## Gate A: source and build
- Pin compiler, SDK, dependencies, and build tool versions.
- Build from a clean checkout with reproducible instructions.
- Review all imported contract code and licenses.
- Run static analysis and formatting checks.

## Gate B: local contract tests
- Verify TEP-74 master getters and TEP-64 metadata.
- Verify initial issuance equals exactly 1,000,000,000 NOVA at 9 decimals.
- Verify the designated recipient receives the complete initial supply.
- Verify `mintable = 0` after issuance.
- Attempt every known mint/admin opcode and prove no supply increase is possible.
- Verify wallet-address derivation for multiple owners.
- Verify transfers between holders, insufficient-balance rejection, notifications, excesses, and bounce/error paths.
- Verify transfer operations preserve total supply.
- Verify burn behavior, if implemented, can only reduce supply.
- Fuzz message parsing, amounts, addresses, and boundary conditions.

## Gate C: TON Testnet
- Use a dedicated Testnet wallet with no Mainnet secrets or funds.
- Deploy the master and verify its address and code hash.
- Verify supply, mintability, admin state, metadata, and derived Jetton wallet addresses through independent tooling.
- Exercise transfers between two independently controlled Testnet wallets.
- Confirm the receiving wallet displays the correct NOVA Jetton and balance.
- Record transaction hashes, fees, and test evidence.

## Gate D: independent review
- Obtain an independent smart-contract review.
- Resolve all critical and high-severity findings.
- Review custody, metadata hosting, ticker collisions, and legal/compliance requirements.
- Publish verified source, build instructions, code hashes, and deployment addresses.

## Gate E: Mainnet release
- Require explicit owner approval immediately before signing.
- Verify TON Mainnet is selected in TON Connect.
- Verify the exact master init data, code hash, metadata, initial recipient, and supply.
- Do not request or handle seed phrases or private keys.
- After deployment, independently query the master and perform a small transfer test.
- Publish the canonical Jetton master address. Wallets and explorers must identify the asset by this address, not by name or ticker alone.

## Release blockers
Mainnet deployment is blocked until Gates A-D pass and the owner explicitly approves the Mainnet transaction. A successful build or Testnet deployment is not a security audit.
