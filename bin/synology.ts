#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { SynologyStack } from '../lib/synology-stack';

const app = new cdk.App();
new SynologyStack(app, 'SynologyDS213Stack', {

  env: { region: 'eu-west-1' },

  /* For more information, see https://docs.aws.amazon.com/cdk/latest/guide/environments.html */
});