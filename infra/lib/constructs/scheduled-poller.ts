import { Construct } from 'constructs';

// Reusable pattern: EventBridge Scheduler rule + Lambda for a single ingestion job
export interface ScheduledPollerProps {
  // TODO: lambda fn, schedule expression, description
}

export class ScheduledPoller extends Construct {
  constructor(scope: Construct, id: string, _props: ScheduledPollerProps) {
    super(scope, id);
  }
}
