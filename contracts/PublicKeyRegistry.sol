// SPDX-License-Identifier: MIT
pragma solidity ^0.8.18;

contract PublicKeyRegistry {
    mapping(bytes32 => bytes) public publicKeys;
    event PublicKeyRegistered(bytes32 indexed usernameHash, bytes publicKey);

    function registerPublicKey(bytes32 usernameHash, bytes calldata publicKey) external {
        require(publicKeys[usernameHash].length == 0, "Already registered");
        publicKeys[usernameHash] = publicKey;
        emit PublicKeyRegistered(usernameHash, publicKey);
    }

    function getPublicKey(bytes32 usernameHash) external view returns (bytes memory) {
        return publicKeys[usernameHash];
    }
}
