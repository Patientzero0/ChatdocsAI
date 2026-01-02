package com.example.Aditya.Chatdocs.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.S3Configuration;

import java.net.URI;

@Configuration
public class S3Config {

    @Value("${aws.access-key}")
    private String accessKey;

    @Value("${aws.secret-key}")
    private String secretKey;

    // Should match your bucket's region (e.g. us-east-1, eu-west-1)
    @Value("${aws.region}")
    private String region;

    // Optional: explicit endpoint override (e.g. https://s3.eu-west-1.amazonaws.com)
    @Value("${aws.endpoint-override:}")
    private String endpointOverride;

    // Optional: enable path-style addressing when required by provider (default false)
    @Value("${aws.path-style:false}")
    private boolean pathStyleAccess;

    // Optional: when true and endpointOverride is not set, construct a regional S3 endpoint automatically
    @Value("${aws.force-region-endpoint:false}")
    private boolean forceRegionEndpoint;

    @Bean
    public S3Client s3Client() {
        S3Configuration s3config = S3Configuration.builder()
                .pathStyleAccessEnabled(pathStyleAccess)
                .build();

        // build client without referencing inner Builder type directly
        var s3Builder = S3Client.builder()
                .region(Region.of(region))
                .serviceConfiguration(s3config)
                .credentialsProvider(
                        StaticCredentialsProvider.create(
                                AwsBasicCredentials.create(accessKey, secretKey)
                        )
                );

        // Resolve endpointOverride: use explicit override if provided; otherwise optionally build a regional endpoint
        String resolvedEndpoint = (endpointOverride != null && !endpointOverride.isBlank()) ? endpointOverride : null;
        if (resolvedEndpoint == null && forceRegionEndpoint) {
            // Special-case us-east-1 which uses the global endpoint
            if ("us-east-1".equals(region) || region == null || region.isBlank()) {
                resolvedEndpoint = "https://s3.amazonaws.com";
            } else {
                resolvedEndpoint = "https://s3." + region + ".amazonaws.com";
            }
        }

        if (resolvedEndpoint != null && !resolvedEndpoint.isBlank()) {
            s3Builder = s3Builder.endpointOverride(URI.create(resolvedEndpoint));
        }

        return s3Builder.build();
    }
}
