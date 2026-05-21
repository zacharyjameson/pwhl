import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

// Budgets with action triggers, GuardDuty, WAF WebACL, SNS alarm topic
export class GuardrailsStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
  }
}
