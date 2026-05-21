import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

// SNS topics per team, device registration table, push fan-out Lambda
export class NotificationsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
  }
}
