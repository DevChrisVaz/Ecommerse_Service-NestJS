# Kubernetes Deployment Guide

This directory contains Kubernetes manifests for deploying the Ecommerce microservice to a Kubernetes cluster.

## Prerequisites

- Kubernetes cluster (v1.24+)
- kubectl configured to access your cluster
- Container registry access (e.g., GitHub Container Registry)
- Ingress controller (e.g., NGINX Ingress Controller)
- cert-manager (optional, for TLS certificates)

## Quick Start

### 1. Create Secrets

Before deploying, create the required secrets:

```bash
# Create database password secret
kubectl create secret generic ecommerce-secrets \
  --from-literal=database-password=YOUR_SECURE_PASSWORD \
  --from-literal=jwt-secret=YOUR_JWT_SECRET \
  -n ecommerce

# Create PostgreSQL password secret
kubectl create secret generic postgres-secrets \
  --from-literal=postgres-password=YOUR_POSTGRES_PASSWORD \
  -n ecommerce
```

### 2. Deploy All Resources

```bash
# Apply all manifests
kubectl apply -f k8s/

# Or apply in specific order
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/redis.yaml
kubectl apply -f k8s/deployment.yaml
```

### 3. Verify Deployment

```bash
# Check all resources
kubectl get all -n ecommerce

# Check pods
kubectl get pods -n ecommerce

# Check services
kubectl get svc -n ecommerce

# Check ingress
kubectl get ingress -n ecommerce
```

## Configuration

### Namespace

All resources are deployed in the `ecommerce` namespace. The namespace is created automatically when you apply the manifests.

### Secrets Management

#### Option 1: Manual Secrets (Development)

```bash
kubectl create secret generic ecommerce-secrets \
  --from-literal=database-password=mypassword \
  --from-literal=jwt-secret=myjwtsecret \
  -n ecommerce
```

#### Option 2: Sealed Secrets (Production)

For production, use [Sealed Secrets](https://github.com/bitnami-labs/sealed-secrets):

```bash
# Install sealed-secrets controller
kubectl apply -f https://github.com/bitnami-labs/sealed-secrets/releases/download/v0.24.0/controller.yaml

# Create sealed secret
echo -n 'mypassword' | kubectl create secret generic ecommerce-secrets \
  --dry-run=client \
  --from-file=database-password=/dev/stdin \
  -o yaml | \
  kubeseal -o yaml > sealed-secret.yaml

# Apply sealed secret
kubectl apply -f sealed-secret.yaml -n ecommerce
```

#### Option 3: External Secrets Operator (Production)

For production with cloud providers, use [External Secrets Operator](https://external-secrets.io/):

```yaml
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: ecommerce-secrets
  namespace: ecommerce
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: aws-secretsmanager
    kind: SecretStore
  target:
    name: ecommerce-secrets
  data:
    - secretKey: database-password
      remoteRef:
        key: ecommerce/database-password
    - secretKey: jwt-secret
      remoteRef:
        key: ecommerce/jwt-secret
```

### Environment Variables

Update the ConfigMap in `deployment.yaml`:

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: ecommerce-config
  namespace: ecommerce
data:
  NODE_ENV: "production"
  PORT: "3000"
  # Add more configuration as needed
```

### Ingress

Update the Ingress configuration in `deployment.yaml`:

```yaml
spec:
  tls:
    - hosts:
        - api.your-domain.com  # Change to your domain
      secretName: ecommerce-tls
  rules:
    - host: api.your-domain.com  # Change to your domain
```

## Scaling

### Manual Scaling

```bash
# Scale to 5 replicas
kubectl scale deployment ecommerce-api --replicas=5 -n ecommerce
```

### Auto-scaling (HPA)

The HorizontalPodAutoscaler is already configured. It will automatically scale based on CPU and memory usage:

- Min replicas: 3
- Max replicas: 10
- CPU threshold: 70%
- Memory threshold: 80%

To adjust the HPA:

```bash
# Edit HPA
kubectl edit hpa ecommerce-api-hpa -n ecommerce
```

## Storage

### PostgreSQL

- Default storage: 10Gi
- Storage class: Use your cluster's default storage class or specify one

To change storage size, edit `postgres.yaml`:

```yaml
volumeClaimTemplates:
  - metadata:
      name: postgres-storage
    spec:
      accessModes: ["ReadWriteOnce"]
      resources:
        requests:
          storage: 20Gi  # Change size
      storageClassName: fast-ssd  # Specify storage class
```

### Redis

- Default storage: 5Gi
- Storage class: Use your cluster's default storage class or specify one

## Monitoring

### Prometheus Metrics

The deployment is configured with Prometheus annotations:

```yaml
annotations:
  prometheus.io/scrape: "true"
  prometheus.io/port: "3000"
  prometheus.io/path: "/metrics"
```

Ensure your Prometheus is configured to scrape these annotations.

### Health Checks

Three types of probes are configured:

1. **Liveness Probe**: `/health/live`
   - Determines when to restart the container
   - Initial delay: 30s
   - Period: 10s

2. **Readiness Probe**: `/health/ready`
   - Determines when the pod can receive traffic
   - Initial delay: 15s
   - Period: 5s

3. **Startup Probe**: `/health/startup`
   - Checks if the application has started
   - Failure threshold: 30 (max 5 minutes)

## Database Migrations

Run database migrations as a Kubernetes Job:

```yaml
apiVersion: batch/v1
kind: Job
metadata:
  name: db-migration
  namespace: ecommerce
spec:
  template:
    spec:
      containers:
        - name: migration
          image: ghcr.io/vaztechs/ecommerce:latest
          command: ["pnpm", "migration:run"]
          envFrom:
            - configMapRef:
                name: ecommerce-config
            - secretRef:
                name: ecommerce-secrets
      restartPolicy: OnFailure
  backoffLimit: 3
```

## Backup

### PostgreSQL Backup

Create a CronJob for regular backups:

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: postgres-backup
  namespace: ecommerce
spec:
  schedule: "0 2 * * *"  # Daily at 2 AM
  jobTemplate:
    spec:
      template:
        spec:
          containers:
            - name: backup
              image: postgres:16-alpine
              command:
                - sh
                - -c
                - |
                  pg_dump -h postgres-service -U ecommerce ecommerce | \
                  gzip > /backup/backup-$(date +%Y%m%d-%H%M%S).sql.gz
              envFrom:
                - secretRef:
                    name: postgres-secrets
              volumeMounts:
                - name: backup
                  mountPath: /backup
          restartPolicy: OnFailure
          volumes:
            - name: backup
              persistentVolumeClaim:
                claimName: postgres-backup-pvc
```

## Troubleshooting

### View Logs

```bash
# View application logs
kubectl logs -f deployment/ecommerce-api -n ecommerce

# View PostgreSQL logs
kubectl logs -f statefulset/postgres -n ecommerce

# View Redis logs
kubectl logs -f statefulset/redis -n ecommerce
```

### Debug Pod

```bash
# Exec into application pod
kubectl exec -it deployment/ecommerce-api -n ecommerce -- sh

# Exec into PostgreSQL pod
kubectl exec -it statefulset/postgres -n ecommerce -- psql -U ecommerce -d ecommerce

# Exec into Redis pod
kubectl exec -it statefulset/redis -n ecommerce -- redis-cli
```

### Check Events

```bash
# View events in namespace
kubectl get events -n ecommerce --sort-by='.lastTimestamp'

# Describe pod for detailed status
kubectl describe pod <pod-name> -n ecommerce
```

### Common Issues

#### Pods stuck in ImagePullBackOff

```bash
# Check image pull secrets
kubectl get secret -n ecommerce

# Create image pull secret
kubectl create secret docker-registry regcred \
  --docker-server=ghcr.io \
  --docker-username=<username> \
  --docker-password=<token> \
  -n ecommerce

# Add to deployment
spec:
  template:
    spec:
      imagePullSecrets:
        - name: regcred
```

#### Database Connection Issues

```bash
# Test database connectivity from app pod
kubectl exec -it deployment/ecommerce-api -n ecommerce -- sh
nc -zv postgres-service 5432
```

#### Insufficient Resources

```bash
# Check node resources
kubectl top nodes

# Check pod resources
kubectl top pods -n ecommerce

# Adjust resource requests/limits in deployment.yaml
```

## Rolling Updates

```bash
# Update image
kubectl set image deployment/ecommerce-api \
  api=ghcr.io/vaztechs/ecommerce:v2.0.0 \
  -n ecommerce

# Check rollout status
kubectl rollout status deployment/ecommerce-api -n ecommerce

# View rollout history
kubectl rollout history deployment/ecommerce-api -n ecommerce

# Rollback to previous version
kubectl rollout undo deployment/ecommerce-api -n ecommerce
```

## Cleanup

```bash
# Delete all resources
kubectl delete -f k8s/

# Delete namespace (this will delete everything)
kubectl delete namespace ecommerce
```

## Security Best Practices

1. **Use Secrets Management**: Never commit secrets to version control
2. **Network Policies**: Implement network policies to restrict traffic
3. **RBAC**: Use Role-Based Access Control
4. **Pod Security Standards**: Apply pod security policies
5. **Image Scanning**: Scan images for vulnerabilities
6. **Regular Updates**: Keep images and dependencies updated

## Additional Resources

- [Kubernetes Documentation](https://kubernetes.io/docs/)
- [kubectl Cheat Sheet](https://kubernetes.io/docs/reference/kubectl/cheatsheet/)
- [Kubernetes Best Practices](https://kubernetes.io/docs/concepts/configuration/overview/)
