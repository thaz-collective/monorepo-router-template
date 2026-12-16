import { initContract } from '@ts-rest/core';
import * as v from 'valibot';

import { response } from '#src/network/valibot/response-message/response';
import { responseArray } from '#src/network/valibot/schema/array';

import { postSchema } from './schema';

const c = initContract();

export const postContract = c.router(
  {
    getPosts: {
      method: 'GET',
      path: '/',
      responses: {
        200: v.object({
          ...response.entries,
          data: responseArray(postSchema),
        }),
        400: response,
        401: response,
        403: response,
        500: response,
      },
    },
    getPostById: {
      method: 'GET',
      path: '/:id',
      pathParams: v.object({
        id: v.string(),
      }),
      responses: {
        200: v.object({
          ...response.entries,
          data: postSchema,
        }),
        400: response,
        401: response,
        403: response,
        404: response,
        500: response,
      },
    },
    createPost: {
      method: 'POST',
      path: '/',
      body: v.object({
        title: v.string(),
        body: v.string(),
      }),
      responses: {
        200: response,
        400: response,
        401: response,
        403: response,
        500: response,
      },
    },
    updatePost: {
      method: 'PUT',
      path: '/',
      body: v.object({
        id: v.number(),
        title: v.string(),
        body: v.string(),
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
    deletePostById: {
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
    pathPrefix: '/posts',
    baseHeaders: {},
  },
);
