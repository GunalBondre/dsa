function maxProfit(prices: number[]): number {
  let maxProfit: number = -Infinity;
  let liocalmin: number = prices[0]!;

  for (let i = 0; i < prices.length; i++) {
    liocalmin = Math.min(liocalmin, prices[i]!);
    maxProfit = Math.max(maxProfit, prices[i]! - liocalmin);
  }
  return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));
