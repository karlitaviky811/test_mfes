import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { UsersQueryItem } from './users-query.models';

export interface UsersListPort {
  getUsers(): Observable<UsersQueryItem[]>;
}

export const USERS_LIST_PORT = new InjectionToken<UsersListPort>('USERS_LIST_PORT');

