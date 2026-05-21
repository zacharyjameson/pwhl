import { Construct } from 'constructs';

// Reusable pattern: Lambda handler wired to a CloudFront cache behavior
export interface CachedEndpointProps {
  // TODO: lambda fn, path pattern, ttl
}

export class CachedEndpoint extends Construct {
  constructor(scope: Construct, id: string, _props: CachedEndpointProps) {
    super(scope, id);
  }
}
