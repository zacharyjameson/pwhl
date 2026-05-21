import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

// Lambda functions + API Gateway HTTP API
export class ApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
  }
}
