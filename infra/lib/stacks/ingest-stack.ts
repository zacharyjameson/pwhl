import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

// EventBridge Scheduler rules + ingestion Lambdas (HockeyTech + Firebase pollers)
export class IngestStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
  }
}
