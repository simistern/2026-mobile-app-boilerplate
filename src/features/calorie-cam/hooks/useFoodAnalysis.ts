import { useMutation, useQueryClient } from '@tanstack/react-query';
import { analyzeImage, FoodAnalysis } from '@/services/ai';
import { db, foodLogs, NewFoodLog } from '@/db';

interface AnalysisResult extends FoodAnalysis {
  imageUri: string;
  logId: number;
}

export const useFoodAnalysis = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      base64,
      imageUri,
    }: {
      base64: string;
      imageUri: string;
    }): Promise<AnalysisResult> => {
      const analysis = await analyzeImage(base64);

      const newLog: NewFoodLog = {
        name: analysis.food,
        calories: analysis.calories,
        imageUri,
      };

      const result = db.insert(foodLogs).values(newLog).returning().get();

      return {
        ...analysis,
        imageUri,
        logId: result.id,
      };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['foodLogs'] });
    },
  });
};

