// Big O -> O(n·k)
// n = number of venues
// k = number of indices for the complement value (in the worst case, all venues could have the same share quantity)

export const route = (venues: number[], target: number): number[] => {
  //  Map from share quantity to the set of indices where that quantity appears
  const objectMap = new Map<number, Set<number>>(); // value -> set of indices

  for (let i = 0; i < venues.length; i++) {
    const value = venues[i];

    // Register the current index under its share value
    if (objectMap.has(value)) {
      const valuesSet = objectMap.get(value) as Set<number>;
      valuesSet.add(i);
    } else {
      objectMap.set(value, new Set([i]));
    }

    // Check if the complement has been seen before
    if (objectMap.has(target - value)) {
      const valuesSet = objectMap.get(target - value) as Set<number>;

      // Find an index from the complement that is not the current one (no same-venue reuse)
      for (const element of valuesSet) {
        if (element !== i) return [element, i];
      }
    }
  }

  // No valid pair found
  return [];
};
