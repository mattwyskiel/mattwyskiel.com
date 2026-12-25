import { expect, test } from "bun:test";

import { previewProgram } from "@whiskey/pulumi-opennext-site/testing";

const program = new URL("./index.ts", import.meta.url).pathname;
const env = {
  CONTENTFUL_SPACE_ID: "synthetic-space",
  CONTENTFUL_ACCESS_TOKEN: "synthetic-contentful-access-token",
};

test.each(["dev", "prod"] as const)(
  "passes the Contentful token to the %s server only as a Pulumi secret",
  async (stack) => {
    const site = await previewProgram(program, stack, env);
    expect(site.serverEnvironment).toMatchObject(env);
    expect(site.plaintext).not.toContain(env.CONTENTFUL_ACCESS_TOKEN);
  },
  60_000,
);

test.each(["CONTENTFUL_SPACE_ID", "CONTENTFUL_ACCESS_TOKEN"])(
  "stops the deployment when %s is empty",
  async (name) => {
    await expect(
      previewProgram(program, "dev", { ...env, [name]: "" }),
    ).rejects.toThrow(`${name} is required`);
  },
  60_000,
);
