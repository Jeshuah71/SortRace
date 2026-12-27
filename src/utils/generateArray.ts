// Generate an array of random numbers
export function generateArray(size: number): number[] {

  // Create an empty array
  const array: number[] = []

  // generate the requested amount of numbers
  for (let i=0; i < size; i++) {

    // Generate the requested amount between 1 and 100
    const number = Math.floor(Math.random() * 100) + 1

    // Add the number to the array
    array.push(number)
  }

  return array
}


