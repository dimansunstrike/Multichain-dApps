// Place the contract ABI here. Replace the array below with the real ABI when available.
export const contractAbi = [
  // Example minimal ERC-721 fragments used by this lab (symbol, name, ownerOf)
  {
    "inputs": [],
    "name": "symbol",
    "outputs": [{"internalType":"string","name":"","type":"string"}],
    "stateMutability":"view",
    "type":"function"
  },
  {
    "inputs": [],
    "name": "name",
    "outputs": [{"internalType":"string","name":"","type":"string"}],
    "stateMutability":"view",
    "type":"function"
  },
  {
    "inputs": [{"internalType":"uint256","name":"tokenId","type":"uint256"}],
    "name": "ownerOf",
    "outputs": [{"internalType":"address","name":"","type":"address"}],
    "stateMutability":"view",
    "type":"function"
  }
] as const;
