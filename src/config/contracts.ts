export const AGROBASE_CONTRACT_ADDRESS = '0x8024F04DC4d136952D7E44b357853598bb6c8a41' as const;

export const AGROBASE_ABI = [
  {
    inputs: [
      { name: 'cropType', type: 'string' },
      { name: 'amountNeeded', type: 'uint256' },
      { name: 'location', type: 'string' },
      { name: 'duration', type: 'uint256' },
      { name: 'description', type: 'string' },
      { name: 'farmSize', type: 'string' },
    ],
    name: 'createLoanRequest',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'loanId', type: 'uint256' }],
    name: 'fundLoan',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [{ name: 'loanId', type: 'uint256' }],
    name: 'getLoan',
    outputs: [
      {
        components: [
          { name: 'id', type: 'uint256' },
          { name: 'farmer', type: 'address' },
          { name: 'cropType', type: 'string' },
          { name: 'amountNeeded', type: 'uint256' },
          { name: 'amountFunded', type: 'uint256' },
          { name: 'location', type: 'string' },
          { name: 'duration', type: 'uint256' },
          { name: 'timestamp', type: 'uint256' },
          { name: 'status', type: 'uint8' },
          { name: 'description', type: 'string' },
          { name: 'farmSize', type: 'string' },
        ],
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getTotalLoans',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'farmer', type: 'address' }],
    name: 'getFarmerLoans',
    outputs: [{ name: '', type: 'uint256[]' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'loanId', type: 'uint256' }],
    name: 'getLoanFunders',
    outputs: [
      {
        components: [
          { name: 'funder', type: 'address' },
          { name: 'amount', type: 'uint256' },
          { name: 'timestamp', type: 'uint256' },
        ],
        name: '',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'loanId', type: 'uint256' },
      { indexed: true, name: 'farmer', type: 'address' },
      { indexed: false, name: 'amountNeeded', type: 'uint256' },
      { indexed: false, name: 'cropType', type: 'string' },
    ],
    name: 'LoanCreated',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'loanId', type: 'uint256' },
      { indexed: true, name: 'funder', type: 'address' },
      { indexed: false, name: 'amount', type: 'uint256' },
    ],
    name: 'LoanFunded',
    type: 'event',
  },
] as const;
