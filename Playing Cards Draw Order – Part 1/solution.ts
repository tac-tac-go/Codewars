import { printDeck } from "./preloaded";
export const draw = (deck: string[]): string[] => {
  const queue = [...deck];
  const drawnCards: string[] = [];
  while (queue.length > 0) {
    drawnCards.push(queue.shift()!);                    
    if (queue.length > 0) queue.push(queue.shift()!);   
  }
  return drawnCards;
};