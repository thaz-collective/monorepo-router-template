import * as v from 'valibot';

import { baseEntity } from '#src/network/valibot/entity/base-entity';

export const basePostSchema = v.object({
  id: v.number(),
  title: v.string(),
  body: v.string(),
});

export const postSchema = v.object({
  ...basePostSchema.entries,
  ...baseEntity.entries,
});
