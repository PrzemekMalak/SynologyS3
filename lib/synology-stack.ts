import {RemovalPolicy, Stack, StackProps, CfnOutput} from "aws-cdk-lib";

import {Construct} from 'constructs';
import {AccessKey, Effect, Policy, PolicyDocument, PolicyStatement, User} from 'aws-cdk-lib/aws-iam';
import {BlockPublicAccess, Bucket, BucketEncryption} from 'aws-cdk-lib/aws-s3'


export class SynologyStack extends Stack {
    constructor(scope: Construct, id: string, props?: StackProps) {
        super(scope, id, props);

        const synologyUser = new User(this,
            'SynologyBackupUser',
            {
                userName: 'synology_backup'
            });

        const synologyUserAccessKey = new AccessKey(this,
            'SynologyUserAccessKey',
            {
                user: synologyUser
            })

        const backupBucket = new Bucket(this,
            'SynologyBackupBucket',
            {
                autoDeleteObjects: false,
                removalPolicy: RemovalPolicy.RETAIN,
                encryption: BucketEncryption.S3_MANAGED,
                blockPublicAccess: BlockPublicAccess.BLOCK_ALL,
            });

        const ps1 = new PolicyStatement({
            effect: Effect.ALLOW,
            actions: [
                's3:ListBucket',
            ],
            resources: [backupBucket.bucketArn, backupBucket.bucketArn + '/*'],
        });

        const ps2 = new PolicyStatement({
            effect: Effect.ALLOW,
            actions: [
                "s3:PutObject",
                "s3:GetObject",
                "s3:AbortMultipartUpload",
                "s3:DeleteObject",
                "s3:ListMultipartUploadParts"
            ],
            resources: [backupBucket.bucketArn + '/*']
        })

        const ps3 = new PolicyStatement({
            effect: Effect.ALLOW,
            actions: [
                "s3:ListBucketMultipartUploads",
                "s3:GetBucketLocation"
            ],
            resources: [backupBucket.bucketArn]
        })
        const ps4 = new PolicyStatement({
            effect: Effect.ALLOW,
            actions: [
                "s3:ListAllMyBuckets"
            ],
            resources: ['*']
        })

        const iamPolicyDocument = new PolicyDocument({
            statements: [
                ps1,
                ps2,
                ps3,
                ps4
            ],
        });

        const iamPolicy = new Policy(this,
            'SynologyBackupUserPolicy',
            {
                document: iamPolicyDocument,
                users: [
                    synologyUser
                ]
            });

        new CfnOutput(this,
            'bucketName',
            {
                value: backupBucket.bucketName
            });

        new CfnOutput(this,
            'accessKeyId',
            {
                value: synologyUserAccessKey.accessKeyId
            });

        new CfnOutput(this,
            'secretAccessKey',
            {
                value: synologyUserAccessKey.secretAccessKey.unsafeUnwrap()
            });
    }
}
