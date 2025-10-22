import { useReadContract, useWriteContract, useWaitForTransactionReceipt, useAccount } from 'wagmi';
import { AGROBASE_CONTRACT_ADDRESS, AGROBASE_ABI } from '@/config/contracts';
import { parseEther } from 'viem';
import { baseSepolia } from 'wagmi/chains';

export function useCreateLoanRequest() {
  const { address: account } = useAccount();
  const { writeContractAsync, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const createLoan = async (
    cropType: string,
    amountNeeded: string,
    location: string,
    duration: number,
    description: string,
    farmSize: string
  ) => {
    if (!account) throw new Error('Wallet not connected');
    
    return await writeContractAsync({
      address: AGROBASE_CONTRACT_ADDRESS,
      abi: AGROBASE_ABI,
      functionName: 'createLoanRequest',
      args: [cropType, parseEther(amountNeeded), location, BigInt(duration), description, farmSize],
      account,
      chain: baseSepolia,
    });
  };

  return { createLoan, isPending, isConfirming, isSuccess, hash };
}

export function useFundLoan() {
  const { address: account } = useAccount();
  const { writeContractAsync, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const fundLoan = async (loanId: number, amount: string) => {
    if (!account) throw new Error('Wallet not connected');
    
    return await writeContractAsync({
      address: AGROBASE_CONTRACT_ADDRESS,
      abi: AGROBASE_ABI,
      functionName: 'fundLoan',
      args: [BigInt(loanId)],
      value: parseEther(amount),
      account,
      chain: baseSepolia,
    });
  };

  return { fundLoan, isPending, isConfirming, isSuccess, hash };
}

export function useGetLoan(loanId: number | undefined) {
  return useReadContract({
    address: AGROBASE_CONTRACT_ADDRESS,
    abi: AGROBASE_ABI,
    functionName: 'getLoan',
    args: loanId !== undefined ? [BigInt(loanId)] : undefined,
    query: {
      enabled: loanId !== undefined,
    },
  });
}

export function useGetTotalLoans() {
  return useReadContract({
    address: AGROBASE_CONTRACT_ADDRESS,
    abi: AGROBASE_ABI,
    functionName: 'getTotalLoans',
  });
}

export function useGetFarmerLoans(address: `0x${string}` | undefined) {
  return useReadContract({
    address: AGROBASE_CONTRACT_ADDRESS,
    abi: AGROBASE_ABI,
    functionName: 'getFarmerLoans',
    args: address ? [address] : undefined,
    query: {
      enabled: !!address,
    },
  });
}

export function useGetLoanFunders(loanId: number | undefined) {
  return useReadContract({
    address: AGROBASE_CONTRACT_ADDRESS,
    abi: AGROBASE_ABI,
    functionName: 'getLoanFunders',
    args: loanId !== undefined ? [BigInt(loanId)] : undefined,
    query: {
      enabled: loanId !== undefined,
    },
  });
}
