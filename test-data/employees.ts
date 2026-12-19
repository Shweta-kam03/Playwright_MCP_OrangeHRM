import { randomUUID } from 'node:crypto';

export type EmployeeData = {
  firstName: string;
  middleName: string;
  lastName: string;
};

export function createUniqueEmployee(): EmployeeData {
  const suffix = randomUUID().slice(0, 8);

  return {
    firstName: `Auto${suffix}`,
    middleName: 'Playwright',
    lastName: 'Employee',
  };
}
