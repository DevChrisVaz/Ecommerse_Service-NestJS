# SA-Infrastructure: Infrastructure and Deployment Architecture

## Document Information

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Date** | November 26, 2025 |
| **Classification** | TECHNICAL - CONFIDENTIAL |
| **Status** | Final |
| **Related Documents** | [SA-System-Overview.md](./SA-System-Overview.md), [SA-Security-Architecture.md](./SA-Security-Architecture.md) |

---

## 1. Overview

This document defines the infrastructure and deployment architecture for the Ecommerce Microservice, including container architecture, Kubernetes deployment, service mesh, observability stack, and CI/CD pipeline requirements.

### 1.1 Infrastructure Principles

1. **Infrastructure as Code**: All infrastructure defined in version-controlled code
2. **Immutable Infrastructure**: Replace, don't patch
3. **12-Factor App**: Follow cloud-native best practices
4. **GitOps**: Git as source of truth for deployments
5. **Observability First**: Built-in monitoring, logging, tracing
6. **Automated Everything**: CI/CD, scaling, recovery

---

## 2. Container Architecture

### 2.1 Container Overview

```mermaid
graph TB
    subgraph "Ecommerce Service Containers"
        API[API Server Container]
        WORKER[Event Processor Container]
        SCHEDULER[Job Scheduler Container]
        MIGRATION[Migration Job Container]
    end

    subgraph "Sidecar Containers"
        ENVOY[Envoy Proxy]
        OTEL[OpenTelemetry Collector]
        VAULT_AGENT[Vault Agent]
    end

    subgraph "Init Containers"
        SECRETS_INIT[Secrets Init]
        MIGRATION_CHECK[Migration Check]
    end

    SECRETS_INIT --> API
    MIGRATION_CHECK --> API
    ENVOY --> API
    OTEL --> API
    VAULT_AGENT --> API
```

### 2.2 Base Image Strategy

```dockerfile
# Base image for all services
FROM node:20-alpine AS base

# Security: Non-root user
RUN addgroup -g 1001 -S ecommerce && \
    adduser -u 1001 -S ecommerce -G ecommerce

# Security: Minimal packages
RUN apk add --no-cache tini

# Production dependencies only
FROM base AS production
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
USER ecommerce
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "dist/main.js"]

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1
```

### 2.3 Container Specifications

| Container | Base Image | Resources (Request/Limit) | Replicas |
|-----------|------------|--------------------------|----------|
| API Server | node:20-alpine | 500m/2000m CPU, 512Mi/2Gi RAM | 3-10 |
| Event Processor | node:20-alpine | 250m/1000m CPU, 256Mi/1Gi RAM | 2-6 |
| Job Scheduler | node:20-alpine | 100m/500m CPU, 128Mi/512Mi RAM | 1 |
| Migration | node:20-alpine | 100m/500m CPU, 256Mi/512Mi RAM | 1 (Job) |

### 2.4 Container Security

```yaml
securityContext:
  runAsNonRoot: true
  runAsUser: 1001
  runAsGroup: 1001
  fsGroup: 1001
  readOnlyRootFilesystem: true
  allowPrivilegeEscalation: false
  capabilities:
    drop:
      - ALL

podSecurityContext:
  seccompProfile:
    type: RuntimeDefault
```

---

## 3. Kubernetes Architecture

### 3.1 Cluster Topology

```mermaid
graph TB
    subgraph "Production Cluster"
        subgraph "System Namespace"
            INGRESS[Ingress Controller]
            CERTMGR[Cert Manager]
            VAULT[Vault Agent Injector]
        end

        subgraph "Istio Namespace"
            ISTIOD[Istiod]
            GATEWAY[Istio Gateway]
        end

        subgraph "Ecommerce Namespace"
            API[API Deployment]
            WORKER[Worker Deployment]
            SCHEDULER[Scheduler Deployment]
            SVC[Service]
            HPA[HPA]
            PDB[PodDisruptionBudget]
        end

        subgraph "Data Namespace"
            PG[PostgreSQL StatefulSet]
            REDIS[Redis StatefulSet]
        end

        subgraph "Monitoring Namespace"
            PROM[Prometheus]
            GRAFANA[Grafana]
            ALERT[AlertManager]
        end

        subgraph "Logging Namespace"
            ELASTIC[Elasticsearch]
            FLUENT[Fluentd]
            KIBANA[Kibana]
        end
    end
```

### 3.2 Namespace Strategy

| Namespace | Purpose | Resource Quota |
|-----------|---------|---------------|
| ecommerce-prod | Production workloads | 32 CPU, 64Gi RAM |
| ecommerce-staging | Staging environment | 16 CPU, 32Gi RAM |
| ecommerce-dev | Development | 8 CPU, 16Gi RAM |
| data-prod | Databases | 64 CPU, 128Gi RAM |
| istio-system | Service mesh | 8 CPU, 16Gi RAM |
| monitoring | Observability stack | 16 CPU, 32Gi RAM |
| logging | ELK stack | 16 CPU, 64Gi RAM |

### 3.3 Deployment Configuration

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: ecommerce-api
  namespace: ecommerce-prod
  labels:
    app: ecommerce
    component: api
    version: v1
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: ecommerce
      component: api
  template:
    metadata:
      labels:
        app: ecommerce
        component: api
        version: v1
      annotations:
        prometheus.io/scrape: "true"
        prometheus.io/port: "3000"
        prometheus.io/path: "/metrics"
        vault.hashicorp.com/agent-inject: "true"
        vault.hashicorp.com/role: "ecommerce"
    spec:
      serviceAccountName: ecommerce-api
      terminationGracePeriodSeconds: 60

      affinity:
        podAntiAffinity:
          preferredDuringSchedulingIgnoredDuringExecution:
            - weight: 100
              podAffinityTerm:
                labelSelector:
                  matchLabels:
                    app: ecommerce
                    component: api
                topologyKey: kubernetes.io/hostname

      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: ScheduleAnyway
          labelSelector:
            matchLabels:
              app: ecommerce

      containers:
        - name: api
          image: ecommerce/api:v1.0.0
          imagePullPolicy: IfNotPresent
          ports:
            - name: http
              containerPort: 3000
          env:
            - name: NODE_ENV
              value: production
            - name: PORT
              value: "3000"
            - name: POD_NAME
              valueFrom:
                fieldRef:
                  fieldPath: metadata.name
          envFrom:
            - configMapRef:
                name: ecommerce-config
          resources:
            requests:
              cpu: 500m
              memory: 512Mi
            limits:
              cpu: 2000m
              memory: 2Gi
          livenessProbe:
            httpGet:
              path: /health/live
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 10
            timeoutSeconds: 5
            failureThreshold: 3
          readinessProbe:
            httpGet:
              path: /health/ready
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 5
            timeoutSeconds: 3
            failureThreshold: 3
          lifecycle:
            preStop:
              exec:
                command: ["/bin/sh", "-c", "sleep 10"]
          volumeMounts:
            - name: tmp
              mountPath: /tmp
            - name: cache
              mountPath: /app/.cache

      volumes:
        - name: tmp
          emptyDir: {}
        - name: cache
          emptyDir: {}
```

### 3.4 Horizontal Pod Autoscaler

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: ecommerce-api-hpa
  namespace: ecommerce-prod
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: ecommerce-api
  minReplicas: 3
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
    - type: Resource
      resource:
        name: memory
        target:
          type: Utilization
          averageUtilization: 80
    - type: Pods
      pods:
        metric:
          name: http_requests_per_second
        target:
          type: AverageValue
          averageValue: "100"
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
        - type: Percent
          value: 10
          periodSeconds: 60
    scaleUp:
      stabilizationWindowSeconds: 0
      policies:
        - type: Percent
          value: 100
          periodSeconds: 15
        - type: Pods
          value: 4
          periodSeconds: 15
      selectPolicy: Max
```

### 3.5 Pod Disruption Budget

```yaml
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: ecommerce-api-pdb
  namespace: ecommerce-prod
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: ecommerce
      component: api
```

---

## 4. Service Mesh (Istio)

### 4.1 Service Mesh Architecture

```mermaid
graph TB
    subgraph "Istio Control Plane"
        ISTIOD[Istiod]
    end

    subgraph "Data Plane"
        subgraph "Pod 1"
            APP1[App Container]
            ENVOY1[Envoy Proxy]
        end

        subgraph "Pod 2"
            APP2[App Container]
            ENVOY2[Envoy Proxy]
        end
    end

    subgraph "External"
        INGRESS[Istio Ingress Gateway]
        EGRESS[Istio Egress Gateway]
    end

    INGRESS --> ENVOY1
    ENVOY1 <-->|mTLS| ENVOY2
    ENVOY2 --> EGRESS

    ISTIOD --> ENVOY1
    ISTIOD --> ENVOY2
```

### 4.2 Istio Configuration

```yaml
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: ecommerce-api
  namespace: ecommerce-prod
spec:
  hosts:
    - ecommerce-api
  http:
    - match:
        - headers:
            x-api-version:
              exact: "v2"
      route:
        - destination:
            host: ecommerce-api
            subset: v2
          weight: 100
    - route:
        - destination:
            host: ecommerce-api
            subset: v1
          weight: 100
      retries:
        attempts: 3
        perTryTimeout: 5s
        retryOn: connect-failure,refused-stream,unavailable,cancelled,retriable-4xx,503
      timeout: 30s
---
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: ecommerce-api
  namespace: ecommerce-prod
spec:
  host: ecommerce-api
  trafficPolicy:
    connectionPool:
      tcp:
        maxConnections: 100
      http:
        h2UpgradePolicy: UPGRADE
        http1MaxPendingRequests: 100
        http2MaxRequests: 1000
    loadBalancer:
      simple: LEAST_REQUEST
    outlierDetection:
      consecutive5xxErrors: 5
      interval: 10s
      baseEjectionTime: 30s
      maxEjectionPercent: 50
  subsets:
    - name: v1
      labels:
        version: v1
    - name: v2
      labels:
        version: v2
```

### 4.3 mTLS Policy

```yaml
apiVersion: security.istio.io/v1beta1
kind: PeerAuthentication
metadata:
  name: default
  namespace: ecommerce-prod
spec:
  mtls:
    mode: STRICT
---
apiVersion: security.istio.io/v1beta1
kind: AuthorizationPolicy
metadata:
  name: ecommerce-api-policy
  namespace: ecommerce-prod
spec:
  selector:
    matchLabels:
      app: ecommerce
      component: api
  rules:
    - from:
        - source:
            principals:
              - cluster.local/ns/istio-system/sa/istio-ingressgateway-service-account
              - cluster.local/ns/ecommerce-prod/sa/ecommerce-worker
    - from:
        - source:
            namespaces:
              - monitoring
      to:
        - operation:
            paths:
              - /metrics
              - /health/*
```

---

## 5. Observability Stack

### 5.1 Observability Architecture

```mermaid
graph TB
    subgraph "Application"
        APP[Application Pods]
    end

    subgraph "Collection"
        OTEL[OpenTelemetry Collector]
        FLUENT[Fluentd/Fluent Bit]
    end

    subgraph "Storage"
        PROM[(Prometheus)]
        ELASTIC[(Elasticsearch)]
        JAEGER[(Jaeger)]
    end

    subgraph "Visualization"
        GRAFANA[Grafana]
        KIBANA[Kibana]
        JAEGER_UI[Jaeger UI]
    end

    subgraph "Alerting"
        ALERT[AlertManager]
        PAGER[PagerDuty]
        SLACK[Slack]
    end

    APP -->|Metrics| OTEL
    APP -->|Logs| FLUENT
    APP -->|Traces| OTEL

    OTEL --> PROM
    OTEL --> JAEGER
    FLUENT --> ELASTIC

    PROM --> GRAFANA
    ELASTIC --> KIBANA
    JAEGER --> JAEGER_UI

    PROM --> ALERT
    ALERT --> PAGER
    ALERT --> SLACK
```

### 5.2 Logging Configuration

```yaml
# Fluent Bit configuration
fluent-bit:
  config:
    inputs: |
      [INPUT]
          Name              tail
          Path              /var/log/containers/*.log
          Parser            docker
          Tag               kube.*
          Mem_Buf_Limit     5MB
          Skip_Long_Lines   On

    filters: |
      [FILTER]
          Name                kubernetes
          Match               kube.*
          Merge_Log           On
          Keep_Log            Off
          K8S-Logging.Parser  On
          K8S-Logging.Exclude On

      [FILTER]
          Name          modify
          Match         kube.*
          Add           cluster production
          Add           environment prod

    outputs: |
      [OUTPUT]
          Name            es
          Match           kube.*
          Host            elasticsearch.logging
          Port            9200
          Logstash_Format On
          Logstash_Prefix ecommerce
          Retry_Limit     False
          tls             On
          tls.verify      Off
```

### 5.3 Metrics Configuration

```yaml
# Prometheus ServiceMonitor
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: ecommerce-api
  namespace: monitoring
  labels:
    app: ecommerce
spec:
  selector:
    matchLabels:
      app: ecommerce
      component: api
  namespaceSelector:
    matchNames:
      - ecommerce-prod
  endpoints:
    - port: http
      path: /metrics
      interval: 15s
      scrapeTimeout: 10s
```

### 5.4 Key Metrics

| Metric | Type | Description | Alert Threshold |
|--------|------|-------------|-----------------|
| http_request_duration_seconds | Histogram | Request latency | P99 > 500ms |
| http_requests_total | Counter | Total requests | Rate change > 50% |
| http_request_errors_total | Counter | Error count | Rate > 1% |
| db_connection_pool_active | Gauge | Active DB connections | > 80% pool |
| cache_hit_ratio | Gauge | Cache effectiveness | < 90% |
| kafka_consumer_lag | Gauge | Event processing lag | > 1000 |

### 5.5 Distributed Tracing

```yaml
# OpenTelemetry configuration
opentelemetry:
  traces:
    sampler:
      type: parentbased_traceidratio
      ratio: 0.1  # Sample 10% of traces

  exporters:
    jaeger:
      endpoint: jaeger-collector.tracing:14268
      protocol: http/thrift.binary

  processors:
    batch:
      timeout: 1s
      send_batch_size: 512

  resource:
    attributes:
      service.name: ecommerce-api
      service.version: ${VERSION}
      deployment.environment: production
```

---

## 6. CI/CD Pipeline

### 6.1 Pipeline Architecture

```mermaid
graph TB
    subgraph "Source"
        GIT[GitHub Repository]
    end

    subgraph "CI Pipeline"
        BUILD[Build]
        TEST[Test]
        SECURITY[Security Scan]
        PUBLISH[Publish Image]
    end

    subgraph "CD Pipeline"
        ARGOCD[ArgoCD]
        STAGING[Deploy Staging]
        E2E[E2E Tests]
        PROD[Deploy Production]
    end

    subgraph "Environments"
        STAGING_ENV[Staging Cluster]
        PROD_ENV[Production Cluster]
    end

    GIT --> BUILD
    BUILD --> TEST
    TEST --> SECURITY
    SECURITY --> PUBLISH
    PUBLISH --> ARGOCD
    ARGOCD --> STAGING
    STAGING --> E2E
    E2E --> PROD
    STAGING --> STAGING_ENV
    PROD --> PROD_ENV
```

### 6.2 CI Pipeline (GitHub Actions)

```yaml
name: CI Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Build
        run: npm run build

      - name: Test
        run: npm run test:coverage

      - name: Upload coverage
        uses: codecov/codecov-action@v3

  security:
    runs-on: ubuntu-latest
    needs: build
    steps:
      - uses: actions/checkout@v4

      - name: SAST Scan
        uses: github/codeql-action/analyze@v2

      - name: Dependency Scan
        run: npm audit --audit-level=high

      - name: Secret Scan
        uses: trufflesecurity/trufflehog@main

  docker:
    runs-on: ubuntu-latest
    needs: [build, security]
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4

      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3

      - name: Login to Registry
        uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - name: Build and Push
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: |
            ghcr.io/${{ github.repository }}:${{ github.sha }}
            ghcr.io/${{ github.repository }}:latest
          cache-from: type=gha
          cache-to: type=gha,mode=max

      - name: Scan Container
        uses: aquasecurity/trivy-action@master
        with:
          image-ref: ghcr.io/${{ github.repository }}:${{ github.sha }}
          severity: 'CRITICAL,HIGH'
          exit-code: '1'
```

### 6.3 CD Pipeline (ArgoCD)

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: ecommerce-prod
  namespace: argocd
spec:
  project: ecommerce
  source:
    repoURL: https://github.com/org/ecommerce-manifests
    targetRevision: main
    path: overlays/production
    kustomize:
      images:
        - ghcr.io/org/ecommerce-api

  destination:
    server: https://kubernetes.default.svc
    namespace: ecommerce-prod

  syncPolicy:
    automated:
      prune: true
      selfHeal: true
    syncOptions:
      - CreateNamespace=true
      - PrunePropagationPolicy=foreground
    retry:
      limit: 5
      backoff:
        duration: 5s
        factor: 2
        maxDuration: 3m

  revisionHistoryLimit: 10
```

### 6.4 Deployment Strategies

| Strategy | Use Case | Configuration |
|----------|----------|---------------|
| Rolling Update | Standard deployments | maxSurge: 1, maxUnavailable: 0 |
| Blue-Green | Zero-downtime releases | Istio traffic shifting |
| Canary | Risk mitigation | Progressive traffic: 10% -> 50% -> 100% |
| Feature Flags | Gradual rollout | LaunchDarkly integration |

### 6.5 Canary Deployment

```yaml
apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: ecommerce-api
  namespace: ecommerce-prod
spec:
  replicas: 5
  strategy:
    canary:
      canaryService: ecommerce-api-canary
      stableService: ecommerce-api-stable
      trafficRouting:
        istio:
          virtualService:
            name: ecommerce-api
      steps:
        - setWeight: 10
        - pause: {duration: 5m}
        - analysis:
            templates:
              - templateName: success-rate
        - setWeight: 30
        - pause: {duration: 5m}
        - analysis:
            templates:
              - templateName: success-rate
        - setWeight: 50
        - pause: {duration: 10m}
        - setWeight: 100
      analysis:
        successfulRunHistoryLimit: 3
        unsuccessfulRunHistoryLimit: 3
```

---

## 7. Environment Configuration

### 7.1 Environment Matrix

| Environment | Purpose | Cluster | Data | Retention |
|-------------|---------|---------|------|-----------|
| Development | Feature development | dev-cluster | Synthetic | 7 days |
| Staging | Integration testing | staging-cluster | Anonymized prod | 30 days |
| Production | Live traffic | prod-cluster | Real | Per policy |
| DR | Disaster recovery | dr-cluster | Replicated | Sync |

### 7.2 Configuration Management

```yaml
# ConfigMap for environment-specific settings
apiVersion: v1
kind: ConfigMap
metadata:
  name: ecommerce-config
  namespace: ecommerce-prod
data:
  LOG_LEVEL: "info"
  LOG_FORMAT: "json"
  CACHE_TTL: "3600"
  RATE_LIMIT_ENABLED: "true"
  FEATURE_SUBSCRIPTIONS: "true"
  FEATURE_B2B: "true"

---
# External secrets for sensitive data
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: ecommerce-secrets
  namespace: ecommerce-prod
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: vault-backend
    kind: ClusterSecretStore
  target:
    name: ecommerce-secrets
  data:
    - secretKey: DATABASE_URL
      remoteRef:
        key: secret/ecommerce/prod/database
        property: url
    - secretKey: REDIS_URL
      remoteRef:
        key: secret/ecommerce/prod/redis
        property: url
```

---

## 8. Disaster Recovery

### 8.1 DR Architecture

```mermaid
graph TB
    subgraph "Primary Region (us-east-1)"
        PROD_LB[Load Balancer]
        PROD_K8S[Kubernetes Cluster]
        PROD_DB[(PostgreSQL Primary)]
        PROD_REDIS[(Redis)]
    end

    subgraph "DR Region (us-west-2)"
        DR_LB[Load Balancer]
        DR_K8S[Kubernetes Cluster]
        DR_DB[(PostgreSQL Standby)]
        DR_REDIS[(Redis)]
    end

    subgraph "Global"
        DNS[Route 53]
        S3[(S3 Backup)]
    end

    DNS -->|Active| PROD_LB
    DNS -.->|Passive| DR_LB

    PROD_DB -->|Streaming Replication| DR_DB
    PROD_K8S -->|Backup| S3
    DR_K8S -->|Restore| S3
```

### 8.2 Recovery Objectives

| Metric | Target | Measurement |
|--------|--------|-------------|
| **RTO** | 4 hours | Time to restore service |
| **RPO** | 1 hour | Maximum data loss |
| **MTTR** | 2 hours | Mean time to recovery |

### 8.3 Failover Procedures

```yaml
failover:
  automatic:
    enabled: false  # Manual approval required
    health_check_interval: 30s
    failure_threshold: 3

  steps:
    - name: verify_primary_failure
      timeout: 5m
      approval: required

    - name: promote_database
      action: pg_promote
      target: dr-postgres

    - name: update_dns
      action: route53_failover
      target: dr-region

    - name: scale_dr_cluster
      action: kubectl_scale
      replicas: production_level

    - name: verify_services
      action: run_health_checks
      timeout: 10m

  rollback:
    enabled: true
    approval: required
```

---

## 9. Cost Optimization

### 9.1 Resource Optimization

| Strategy | Implementation | Savings |
|----------|---------------|---------|
| Right-sizing | Resource request tuning | 20-30% |
| Spot instances | Non-critical workloads | 60-70% |
| Reserved capacity | Databases, base capacity | 30-50% |
| Auto-scaling | Scale to zero in non-prod | Variable |
| Storage tiering | Move old data to cheaper storage | 40-60% |

### 9.2 Cost Monitoring

```yaml
# Kubecost configuration
kubecost:
  enabled: true
  alerts:
    - name: namespace-budget
      namespace: ecommerce-prod
      budget: 5000
      currency: USD
      period: monthly
      action: slack_notify

    - name: pod-efficiency
      threshold: 50
      action: email_notify
```

---

## 10. Runbooks

### 10.1 Common Operations

| Operation | Runbook | Approval |
|-----------|---------|----------|
| Scale deployment | runbooks/scale.md | None |
| Database failover | runbooks/db-failover.md | 2 approvers |
| Secret rotation | runbooks/rotate-secrets.md | Security team |
| Emergency rollback | runbooks/rollback.md | On-call |
| Incident response | runbooks/incident.md | None |

### 10.2 Health Checks

```yaml
# Health check endpoints
health:
  live:
    path: /health/live
    checks:
      - application_running
    timeout: 5s

  ready:
    path: /health/ready
    checks:
      - database_connected
      - cache_connected
      - kafka_connected
    timeout: 10s

  startup:
    path: /health/startup
    checks:
      - migrations_complete
      - cache_warmed
    timeout: 120s
```

---

## Related Documents

- [SA-System-Overview.md](./SA-System-Overview.md) - System context
- [SA-Security-Architecture.md](./SA-Security-Architecture.md) - Security details
- [SA-Data-Architecture.md](./SA-Data-Architecture.md) - Data layer
- [Database Architecture](../Database%20Architecture.md) - Database details

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-26 | Infrastructure Team | Initial infrastructure documentation |
