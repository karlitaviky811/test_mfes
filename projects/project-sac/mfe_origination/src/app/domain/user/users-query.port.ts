import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { UsersQueryItem } from './users-query.models';

export interface UsersQueryPort {
  getUsers(): Observable<UsersQueryItem[]>;
}

export const USERS_QUERY_PORT = new InjectionToken<UsersQueryPort>('USERS_QUERY_PORT');

