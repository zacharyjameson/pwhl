import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

// CloudFront distribution, WAF WebACL, Route53 records
export class NetworkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
  }
}
