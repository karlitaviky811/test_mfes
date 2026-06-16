import { inject, Injectable } from '@angular/core';
import { UsersApiService } from '@mfe-workspace/lib-core';
import { Observable } from 'rxjs';
import { UsersQueryItem } from '../../domain/user/users-query.models';
import { UsersQueryPort } from '../../domain/user/users-query.port';

@Injectable()
export class UsersQueryLibCoreAdapter implements UsersQueryPort {
  private readonly usersApiService = inject(UsersApiService);

  getUsers(): Observable<UsersQueryItem[]> {
    return this.usersApiService.getUsers();
  }
}
