import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiClientService } from '../http/api-client.service';
import { CoreUserApiItem, UsersApiResponse } from './users.models';

@Injectable({ providedIn: 'root' })
export class UsersApiService {
  private readonly apiClient = inject(ApiClientService);
  private readonly usersPath = '/api/originationbe/users';

  getUsers(): Observable<CoreUserApiItem[]> {
    return this.apiClient.get<UsersApiResponse>(this.usersPath).pipe(
      map((response) => this.normalizeUsers(response))
    );
  }

  private normalizeUsers(response: UsersApiResponse): CoreUserApiItem[] {
    const parsed = this.parseIfJsonString(response);
    if (Array.isArray(parsed)) {
      return parsed;
    }

    const source = (parsed ?? {}) as Record<string, unknown>;
    const dataNode = source['data'];
    const nestedDataNode = this.asRecord(dataNode)?.['data'];
    const nestedContent = this.asRecord(dataNode)?.['content'];

    const candidates = [
      nestedContent,
      this.asRecord(nestedDataNode)?.['content'],
      source['content'],
      dataNode,
      source['users'],
      source['items'],
      source['results'],
    ];
    const firstArray = candidates.find((value) => Array.isArray(value));

    return (firstArray as CoreUserApiItem[] | undefined) ?? [];
  }

  private parseIfJsonString(value: unknown): unknown {
    if (typeof value !== 'string') {
      return value;
    }
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return value as Record<string, unknown>;
    }
    return null;
  }
}

