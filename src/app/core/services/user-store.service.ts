import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface UserState {
  userId: number | null;
  username: string | null;
}

@Injectable({ providedIn: 'root' })
export class UserStoreService {
  private readonly _state$ = new BehaviorSubject<UserState>({
    userId: null,
    username: null,
  });

  readonly state$ = this._state$.asObservable();

  set(user: UserState) {
    this._state$.next(user);
  }

  clear() {
    this._state$.next({ userId: null, username: null });
  }

  get snapshot() {
    return this._state$.value;
  }
}
