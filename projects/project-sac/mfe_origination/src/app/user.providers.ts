import { Provider } from '@angular/core';
import { GetUsersUseCase } from './application/user/get-users.use-case';
import { USERS_QUERY_PORT } from './domain/user/users-query.port';
import { UsersQueryLibCoreAdapter } from './infrastructure/user/users-query-lib-core.adapter';

// Hexagonal composition root for user list: domain port -> infrastructure adapter.
export const USER_HEXAGONAL_PROVIDERS: Provider[] = [
  GetUsersUseCase,
  UsersQueryLibCoreAdapter,
  { provide: USERS_QUERY_PORT, useExisting: UsersQueryLibCoreAdapter },
];

