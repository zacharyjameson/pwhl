#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { GuardrailsStack } from '../lib/stacks/guardrails-stack';
import { StorageStack } from '../lib/stacks/storage-stack';
import { ApiStack } from '../lib/stacks/api-stack';
import { CdnStack } from '../lib/stacks/cdn-stack';

const app = new cdk.App();
const env = { account: process.env.CDK_DEFAULT_ACCOUNT, region: 'us-east-1' };

new GuardrailsStack(app, 'PwhlGuardrails', { env });
new StorageStack(app, 'PwhlStorage', { env });
new ApiStack(app, 'PwhlApi', { env });
new CdnStack(app, 'PwhlCdn', { env });
