import { initContract } from '@ts-rest/core';
import * as v from 'valibot';

import { response } from '#src/network/valibot/response-message/response';
import { responseArray } from '#src/network/valibot/schema/array';

import { userSchema } from './schema';

const c = initContract();

export const userContract = c.router(
  {
    getUsers: {
      method: 'GET',
      path: '/',
      responses: {
        200: v.object({
          ...response.entries,
          data: responseArray(userSchema),
        }),
        400: response,
        401: response,
        403: response,
        500: response,
      },
    },
    getUserById: {
      method: 'GET',
      path: '/:id',
      pathParams: v.object({
        id: v.string(),
      }),
      responses: {
        200: v.object({
          ...response.entries,
          data: userSchema,
        }),
        400: response,
        401: response,
        403: response,
        404: response,
        500: response,
      },
    },
    createUser: {
      method: 'POST',
      path: '/',
      body: v.object({
        name: v.string(),
        email: v.string(),
      }),
      responses: {
        200: response,
        400: response,
        401: response,
        403: response,
        500: response,
      },
    },
    updateUser: {
      method: 'PUT',
      path: '/',
      body: v.object({
        id: v.number(),
        name: v.string(),
        email: v.string(),
      }),
      responses: {
        200: response,
        400: response,
        401: response,
        403: response,
        404: response,
        500: response,
      },
    },
    deleteUserById: {
      method: 'DELETE',
      path: '/:id',
      pathParams: v.object({
        id: v.string(),
      }),
      responses: {
        200: response,
        400: response,
        401: response,
        403: response,
        404: response,
        500: response,
      },
    },
  },
  {
    pathPrefix: '/users',
    baseHeaders: {},
  },
);
