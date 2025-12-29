export interface FoodAnalysis {
  food: string;
  calories: number;
  confidence: number;
}

export const analyzeImage = async (base64: string): Promise<FoodAnalysis> => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const mockFoods: FoodAnalysis[] = [
    { food: 'Apple', calories: 95, confidence: 0.92 },
    { food: 'Banana', calories: 105, confidence: 0.89 },
    { food: 'Grilled Chicken Breast', calories: 165, confidence: 0.85 },
    { food: 'Caesar Salad', calories: 350, confidence: 0.78 },
    { food: 'Slice of Pizza', calories: 285, confidence: 0.91 },
    { food: 'Bowl of Rice', calories: 206, confidence: 0.88 },
  ];

  return mockFoods[Math.floor(Math.random() * mockFoods.length)];
};

