// Helper to simulate a draw (Phase 4)
export function findWinners(winningNumbers: number[], allUserScores: { userId: string, scores: number[] }[]) {
  const winners: { userId: string, matches: number, prizeAmount: number }[] = []

  allUserScores.forEach(u => {
    // Count how many of the winning numbers the user has in their last 5 scores
    const matches = u.scores.filter(s => winningNumbers.includes(s)).length
    
    if (matches >= 3) {
      winners.push({ 
        userId: u.userId, 
        matches,
        prizeAmount: 0 // Will be calculated based on pool
      })
    }
  })
  
  return winners
}

export function calculatePrizePool(totalSubscribedUsers: number, subFee: number = 30, customTotal?: number) {
  // PRD: A fixed portion contributes to prize pool. Default is 50%.
  const totalPrizePool = (customTotal && customTotal > 0) ? customTotal : totalSubscribedUsers * subFee * 0.5
  
  return {
    total: totalPrizePool,
    fiveMatch: totalPrizePool * 0.40, // 40% for 5-number match
    fourMatch: totalPrizePool * 0.35, // 35% for 4-number match
    threeMatch: totalPrizePool * 0.25  // 25% for 3-number match
  }
}
