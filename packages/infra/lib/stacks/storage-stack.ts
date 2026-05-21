import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

// DynamoDB tables (games, standings, players, teams, stats), S3 assets bucket
export class StorageStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
  }
}
