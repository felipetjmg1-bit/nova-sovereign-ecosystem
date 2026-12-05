# Security Model

## Design choices

The token inherits OpenZeppelin ERC20 and exposes no custom privileged functions. Fixed supply and absence of admin controls reduce governance and key-compromise attack surfaces.

## Risks that remain

- Treasury key compromise or loss.
- User wallet compromise, phishing and malicious approvals.
- Dependency, compiler, toolchain or build-environment compromise.
- Incorrect frontend or integration logic.
- Chain congestion, reorganization, sequencer or RPC availability issues.
- Legal, tax, sanctions and consumer-protection obligations.
- Human error during a future deployment.

## Required pre-production controls

- Independent audit of exact source and build artifacts.
- Reproducible build and bytecode verification.
- Multisig treasury custody with documented signers and recovery.
- Hardware-backed key management.
- Dependency pinning and software composition analysis.
- Monitoring, incident playbooks and public disclosures.
- Legal review for Brazil and every target jurisdiction.
