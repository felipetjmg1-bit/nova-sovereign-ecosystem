// SPDX-License-Identifier: MIT
pragma solidity 0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title NOVAToken
 * @notice Fixed-supply ERC-20 prototype for the NOVA ecosystem.
 * @dev No post-deployment mint, burn, pause, blacklist, tax, proxy or admin role.
 *      Deploy only to a local chain or testnet until independent review is complete.
 */
contract NOVAToken is ERC20 {
    uint256 public constant MAX_SUPPLY = 1_000_000_000 * 10 ** 18;

    error ZeroTreasury();

    constructor(address initialTreasury) ERC20("NOVA", "NOVA") {
        if (initialTreasury == address(0)) revert ZeroTreasury();
        _mint(initialTreasury, MAX_SUPPLY);
    }
}
