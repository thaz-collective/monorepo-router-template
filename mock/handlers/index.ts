import { http, passthrough } from 'msw';

import { handlers as postsHandlers } from './posts';
import { handlers as usersHandlers } from './users';

export const handlers = [http.post('/__tsd/*', () => passthrough()), ...postsHandlers, ...usersHandlers];
