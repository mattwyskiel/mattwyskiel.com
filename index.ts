import * as pulumi from "@pulumi/pulumi";
import { NextJsSite } from "@whiskey/pulumi-opennext-site";
import { getStack } from "@whiskey/pulumi-utils/stacks";

const stack = pulumi.getStack();
const coreApi = getStack("api");
const siteName = `mattwyskiel-dotcom-${stack}`;
const resourceNameBase = siteName;
const cloudfrontFunctionName =
  stack === "prod" ? "site-cloudfront-function-0c54d6a" : undefined;

const requireEnv = (name: string) => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required to deploy mattwyskiel.com`);
  return value;
};

const site = new NextJsSite(siteName, {
  path: "src",
  cache: {
    apiCachePolicyId: coreApi.getOutput("opennextApiCachePolicyId"),
    serverCachePolicyId: coreApi.getOutput("opennextServerCachePolicyId"),
  },
  environment: {
    CONTENTFUL_SPACE_ID: requireEnv("CONTENTFUL_SPACE_ID"),
    CONTENTFUL_ACCESS_TOKEN: pulumi.secret(
      requireEnv("CONTENTFUL_ACCESS_TOKEN"),
    ),
    NEXT_PUBLIC_STACK: stack,
  },
  oldName: ["mattwyskiel-dotcom", "site"],
  resourceNameBase,
  cloudfrontFunctionName,
  customDomain:
    stack === "prod"
      ? {
          mode: "existing",
          domainName: "mattwyskiel.com",
          certificateArn:
            "arn:aws:acm:us-east-1:662292074719:certificate/441a3988-039c-482b-aefb-d49473ebeb23",
          dns: {
            mode: "route53",
            hostedZoneName: "mattwyskiel.com",
          },
        }
      : {
          mode: "create",
          domainName: `${stack}.mattwyskiel.com`,
          hostedZoneName: "mattwyskiel.com",
          includeWWW: false,
        },
});

export const url = site.url;
