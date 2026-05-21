#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { createApp } from '../lib/pwhl-app';

const app = new cdk.App();
createApp(app);
