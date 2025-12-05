import { faker } from "@faker-js/faker";

export type Habit = {
  id: string;
  title: string;
  description: string;
  frequency: "daily" | "weekly" | "monthly";
  streak_count: number;
  last_completed: string;
};

const FREQUENCIES = ["daily", "weekly", "monthly"] as const;

export function generateMockHabits(count = 6): Habit[] {
  return Array.from({ length: count }).map(() => {
    const freq = faker.helpers.arrayElement(FREQUENCIES);
    return {
      id: faker.string.uuid(),
      title: faker.word.adjective() + " " + faker.word.noun(),
      description: faker.hacker.phrase(),
      frequency: freq,
      streak_count: faker.number.int({ min: 0, max: 10 }),
      last_completed: faker.date.recent({ days: 7 }).toISOString()
    };
  });
}
