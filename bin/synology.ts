#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { SynologyStack } from '../lib/synology-stack';

const app = new cdk.App();
new SynologyStack(app, 'SynologyDS213Stack', {
  userName: 'synology_backup',
  env: { region: 'eu-west-1' },
});

new SynologyStack(app, 'SynologyDS213Stack-2', {
  userName: 'synology_backup-ds220plus',
  env: { region: 'eu-west-1' },
});