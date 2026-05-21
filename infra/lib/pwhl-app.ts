import * as cdk from 'aws-cdk-lib';
import { GuardrailsStack } from './stacks/guardrails-stack';
import { DataStack } from './stacks/data-stack';
import { ApiStack } from './stacks/api-stack';
import { IngestStack } from './stacks/ingest-stack';
import { NetworkStack } from './stacks/network-stack';
import { NotificationsStack } from './stacks/notifications-stack';

interface EnvConfig {
  account: string;
  region: string;
  removalPolicy: cdk.RemovalPolicy;
}

const configs: Record<string, EnvConfig> = {
  dev: {
    account: process.env.DEV_ACCOUNT_ID ?? '',
    region: 'us-east-1',
    removalPolicy: cdk.RemovalPolicy.DESTROY,
  },
  prod: {
    account: process.env.PROD_ACCOUNT_ID ?? '',
    region: 'us-east-1',
    removalPolicy: cdk.RemovalPolicy.RETAIN,
  },
};

export function createApp(app: cdk.App): void {
  const envName = (app.node.tryGetContext('env') as string | undefined) ?? 'dev';
  const config = configs[envName];
  if (!config) throw new Error(`Unknown env "${envName}" — valid values: dev, prod`);

  const env = { account: config.account, region: config.region };
  const stackProps = { env };

  new GuardrailsStack(app, 'PwhlGuardrails', stackProps);
  new DataStack(app, 'PwhlData', stackProps);
  new IngestStack(app, 'PwhlIngest', stackProps);
  new ApiStack(app, 'PwhlApi', stackProps);
  new NetworkStack(app, 'PwhlNetwork', stackProps);
  new NotificationsStack(app, 'PwhlNotifications', stackProps);
}
