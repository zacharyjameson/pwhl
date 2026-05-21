import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

// CloudFront distribution in front of API GW + S3 assets, WAF association
export class CdnStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
  }
}
