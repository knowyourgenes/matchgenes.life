import type { SchemaTypeDefinition } from "sanity";
import { homepage } from "./homepage";
import { difference } from "./difference";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homepage, difference],
};
