import * as v from 'valibot';

import { baseEntity } from '#src/network/valibot/entity/base-entity';

export const baseUserSchema = v.object({
  id: v.number(),
  name: v.string(),
  email: v.string(),
});

export const userSchema = v.object({
  ...baseUserSchema.entries,
  ...baseEntity.entries,
});
