import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UsersQueryItem } from '../../domain/user/users-query.models';
import { USERS_QUERY_PORT } from '../../domain/user/users-query.port';

@Injectable()
export class GetUsersUseCase {
  private readonly usersQueryPort = inject(USERS_QUERY_PORT);

  execute(): Observable<UsersQueryItem[]> {
    return this.usersQueryPort.getUsers();
  }
}

