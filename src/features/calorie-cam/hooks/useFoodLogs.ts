import { useQuery } from '@tanstack/react-query';
import { desc } from 'drizzle-orm';
import { db, foodLogs } from '@/db';

export const useFoodLogs = () => {
  return useQuery({
    queryKey: ['foodLogs'],
    queryFn: () => {
      return db.select().from(foodLogs).orderBy(desc(foodLogs.createdAt)).all();
    },
  });
};

export const useTodayCalories = () => {
  return useQuery({
    queryKey: ['todayCalories'],
    queryFn: () => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const logs = db.select().from(foodLogs).all();
      const todayLogs = logs.filter((log) => {
        const logDate = new Date(log.createdAt);
        return logDate >= today;
      });

      return todayLogs.reduce((sum, log) => sum + log.calories, 0);
    },
  });
};

