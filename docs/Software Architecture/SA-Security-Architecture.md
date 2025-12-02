# SA-Security-Architecture: Security Architecture

## Document Information

| Field | Value |
|-------|-------|
| **Version** | 1.0 |
| **Date** | November 26, 2025 |
| **Classification** | CONFIDENTIAL |
| **Status** | Final |
| **Related Documents** | [SA-System-Overview.md](./SA-System-Overview.md), [Security Requirements](../Security%20Requirements.md) |

---

## 1. Overview

This document defines the security architecture for the Ecommerce Microservice, covering authentication flows, authorization implementation, data protection, and API security patterns. It implements the requirements specified in the Security Requirements document.

### 1.1 Security Architecture Principles

1. **Zero Trust**: Never trust, always verify
2. **Defense in Depth**: Multiple layers of security
3. **Least Privilege**: Minimal necessary permissions
4. **Security by Design**: Security embedded at every layer
5. **Fail Secure**: Default to deny on failures
6. **Audit Everything**: Complete traceability

---

## 2. Security Architecture Overview

### 2.1 Security Layers

```mermaid
graph TB
    subgraph "Edge Security"
        WAF[Web Application Firewall]
        DDOS[DDoS Protection]
        CDN[CDN with TLS]
    end

    subgraph "API Gateway Security"
        AUTH[Authentication]
        RATE[Rate Limiting]
        VALIDATE[Request Validation]
    end

    subgraph "Service Security"
        MTLS[mTLS]
        AUTHZ[Authorization]
        INPUT[Input Validation]
    end

    subgraph "Data Security"
        ENCRYPT[Encryption at Rest]
        TLS[TLS in Transit]
        MASK[Data Masking]
    end

    subgraph "Monitoring"
        SIEM[SIEM Integration]
        AUDIT[Audit Logging]
        ALERT[Alerting]
    end

    WAF --> DDOS
    DDOS --> CDN
    CDN --> AUTH
    AUTH --> RATE
    RATE --> VALIDATE
    VALIDATE --> MTLS
    MTLS --> AUTHZ
    AUTHZ --> INPUT
    INPUT --> ENCRYPT
    ENCRYPT --> AUDIT
    AUDIT --> SIEM
```

### 2.2 Trust Boundaries

```mermaid
graph TB
    subgraph "Untrusted Zone"
        INTERNET[Internet]
        CLIENT[Client Apps]
    end

    subgraph "DMZ"
        WAF[WAF]
        GATEWAY[API Gateway]
    end

    subgraph "Trusted Zone - Services"
        ECOMMERCE[Ecommerce Service]
        AUTH_SVC[Auth Service]
        USERS_SVC[Users Service]
    end

    subgraph "Trusted Zone - Data"
        POSTGRES[(PostgreSQL)]
        REDIS[(Redis)]
        KAFKA[Kafka]
    end

    INTERNET -->|HTTPS| WAF
    CLIENT -->|HTTPS| WAF
    WAF -->|HTTPS| GATEWAY
    GATEWAY -->|mTLS| ECOMMERCE
    ECOMMERCE -->|mTLS| AUTH_SVC
    ECOMMERCE -->|mTLS| USERS_SVC
    ECOMMERCE -->|TLS| POSTGRES
    ECOMMERCE -->|TLS| REDIS
    ECOMMERCE -->|TLS| KAFKA

    style INTERNET fill:#f99
    style CLIENT fill:#f99
    style WAF fill:#ff9
    style GATEWAY fill:#ff9
```

---

## 3. Authentication Architecture

### 3.1 Authentication Flow

The Ecommerce service delegates authentication to the Auth Service and validates JWT tokens.

```mermaid
sequenceDiagram
    participant Client
    participant Gateway as API Gateway
    participant Ecommerce
    participant Auth as Auth Service
    participant Redis

    Note over Client,Auth: User has already logged in via Auth Service

    Client->>Gateway: Request + Bearer Token
    Gateway->>Gateway: Validate token format
    Gateway->>Ecommerce: Forward with X-User-Claims

    Ecommerce->>Redis: Check token cache
    alt Token Cached & Valid
        Redis-->>Ecommerce: Cached validation
    else Token Not Cached
        Ecommerce->>Auth: ValidateToken(token)
        Auth->>Auth: Verify signature
        Auth->>Auth: Check revocation
        Auth-->>Ecommerce: TokenValidation
        Ecommerce->>Redis: Cache result (5 min)
    end

    alt Token Valid
        Ecommerce->>Ecommerce: Extract claims
        Ecommerce->>Ecommerce: Process request
        Ecommerce-->>Client: 200 OK
    else Token Invalid
        Ecommerce-->>Client: 401 Unauthorized
    end
```

### 3.2 Token Validation

```yaml
token_validation:
  issuer: "https://auth.example.com"
  audience: "ecommerce-service"
  algorithm: RS256
  public_key_endpoint: "https://auth.example.com/.well-known/jwks.json"

  cache:
    enabled: true
    ttl: 300s  # 5 minutes
    key_pattern: "token:{hash}"

  validation:
    - check_signature: true
    - check_expiration: true
    - check_issuer: true
    - check_audience: true
    - check_revocation: true

  revocation:
    check_interval: 60s
    endpoint: "https://auth.example.com/api/revoked-tokens"
```

### 3.3 JWT Claims Structure

```json
{
  "iss": "https://auth.example.com",
  "sub": "user-uuid",
  "aud": "ecommerce-service",
  "exp": 1700003600,
  "iat": 1700000000,
  "jti": "token-unique-id",
  "customer_id": "customer-uuid",
  "customer_type": "B2C",
  "roles": ["customer"],
  "permissions": [
    "read:products",
    "write:cart",
    "read:orders",
    "write:orders"
  ],
  "segment": "premium",
  "parent_customer_id": null
}
```

### 3.4 Service-to-Service Authentication

```mermaid
sequenceDiagram
    participant Ecommerce
    participant MeshProxy as Service Mesh Proxy
    participant ExternalProxy as Target Service Proxy
    participant External as External Service

    Ecommerce->>MeshProxy: Request
    MeshProxy->>MeshProxy: Attach mTLS certificate
    MeshProxy->>ExternalProxy: mTLS connection
    ExternalProxy->>ExternalProxy: Validate certificate
    ExternalProxy->>External: Forward request
    External-->>ExternalProxy: Response
    ExternalProxy-->>MeshProxy: Response
    MeshProxy-->>Ecommerce: Response
```

---

## 4. Authorization Architecture

### 4.1 Authorization Model

```mermaid
graph TB
    subgraph "Authorization Decision"
        REQUEST[Incoming Request]
        EXTRACT[Extract Claims]
        RBAC[Role Check]
        ABAC[Attribute Check]
        RESOURCE[Resource Owner Check]
        DECISION{Decision}
    end

    REQUEST --> EXTRACT
    EXTRACT --> RBAC
    RBAC -->|Pass| ABAC
    RBAC -->|Fail| DENY[403 Forbidden]
    ABAC -->|Pass| RESOURCE
    ABAC -->|Fail| DENY
    RESOURCE -->|Pass| ALLOW[Allow]
    RESOURCE -->|Fail| DENY
```

### 4.2 Role-Based Access Control (RBAC)

| Role | Description | Permissions |
|------|-------------|-------------|
| **guest** | Unauthenticated user | read:products, read:categories |
| **customer** | B2C customer | write:cart, read:orders, write:orders |
| **business_customer** | B2B customer | customer + read:contract_prices, write:purchase_orders |
| **business_approver** | B2B approver | business_customer + approve:orders |
| **support** | Support agent | read:orders, read:customers, update:orders |
| **admin** | Administrator | Full access |
| **service** | Internal service | Service-specific scopes |

### 4.3 Permission Matrix

| Resource | Guest | Customer | B2B Customer | Admin |
|----------|-------|----------|--------------|-------|
| Products - Read | Yes | Yes | Yes | Yes |
| Products - Write | No | No | No | Yes |
| Cart - Read/Write | No | Own only | Own only | All |
| Orders - Read | No | Own only | Own/Child | All |
| Orders - Write | No | Own only | With approval | All |
| Prices - Read | Public | Public | Contract | All |
| Inventory - Read | Public | Public | Public | All |
| Subscriptions | No | Own only | Own only | All |

### 4.4 Resource-Level Authorization

```mermaid
sequenceDiagram
    participant Request
    participant AuthZ as Authorization Service
    participant Policy as Policy Engine
    participant ResourceDB as Resource DB

    Request->>AuthZ: Can user X access resource Y?

    AuthZ->>Policy: Evaluate policies
    Policy->>Policy: Check role permissions
    Policy->>ResourceDB: Get resource owner
    ResourceDB-->>Policy: Owner info

    alt User is Owner
        Policy-->>AuthZ: ALLOW
    else User is Admin
        Policy-->>AuthZ: ALLOW
    else B2B Parent Access
        Policy->>ResourceDB: Check parent relationship
        ResourceDB-->>Policy: Is child of user
        Policy-->>AuthZ: ALLOW/DENY
    else No Access
        Policy-->>AuthZ: DENY
    end

    AuthZ-->>Request: Decision
```

### 4.5 B2B Authorization Hierarchy

```mermaid
graph TB
    subgraph "B2B Organization"
        PARENT[Parent Account]
        ADMIN[B2B Admin]
        APPROVER[Approver]
        BUYER1[Buyer 1]
        BUYER2[Buyer 2]
    end

    PARENT --> ADMIN
    PARENT --> APPROVER
    PARENT --> BUYER1
    PARENT --> BUYER2

    ADMIN -->|Full access| ORDERS[All Orders]
    APPROVER -->|Approve| PENDING[Pending Orders]
    BUYER1 -->|Own orders| BUYER1_ORDERS[Buyer 1 Orders]
    BUYER2 -->|Own orders| BUYER2_ORDERS[Buyer 2 Orders]
```

---

## 5. API Security

### 5.1 API Gateway Security Controls

```mermaid
graph TB
    subgraph "API Gateway"
        TLS[TLS Termination]
        WAF_CHECK[WAF Integration]
        AUTH_CHECK[Authentication]
        RATE_LIMIT[Rate Limiting]
        VALIDATE[Request Validation]
        TRANSFORM[Header Transformation]
    end

    REQUEST[Request] --> TLS
    TLS --> WAF_CHECK
    WAF_CHECK --> AUTH_CHECK
    AUTH_CHECK --> RATE_LIMIT
    RATE_LIMIT --> VALIDATE
    VALIDATE --> TRANSFORM
    TRANSFORM --> SERVICE[Ecommerce Service]
```

### 5.2 Request Validation

```yaml
request_validation:
  max_body_size: 10MB
  max_header_size: 16KB
  max_uri_length: 2048

  content_types:
    allowed:
      - application/json
      - multipart/form-data

  json:
    max_depth: 10
    max_string_length: 65535

  schemas:
    validate: true
    reject_unknown_fields: false

  headers:
    required:
      - Content-Type
      - Authorization
    forbidden:
      - X-Forwarded-For  # Set by gateway only
```

### 5.3 Input Sanitization

| Field Type | Validation | Sanitization |
|------------|------------|--------------|
| UUID | UUID format regex | Reject invalid |
| Email | RFC 5322 regex | Lowercase, trim |
| Phone | E.164 format | Normalize format |
| URL | Allowed domains only | Reject if not allowed |
| Quantity | 1-9999 integer | Clamp to range |
| Price | Positive decimal | Truncate decimals |
| Text | Max length | Escape HTML |
| HTML | Not allowed | Strip tags |

### 5.4 Rate Limiting Configuration

```yaml
rate_limiting:
  global:
    requests_per_second: 10000
    burst: 15000

  per_customer:
    unauthenticated:
      limit: 10
      window: 60s
    b2c:
      limit: 100
      window: 60s
    b2b:
      limit: 500
      window: 60s
    admin:
      limit: 200
      window: 60s

  per_endpoint:
    "/v1/checkout/complete":
      limit: 5
      window: 60s
    "/v1/carts/{id}/promotions":
      limit: 10
      window: 60s

  response_headers:
    - X-RateLimit-Limit
    - X-RateLimit-Remaining
    - X-RateLimit-Reset
```

### 5.5 CORS Configuration

```yaml
cors:
  allowed_origins:
    - "https://store.example.com"
    - "https://admin.example.com"
    - "https://mobile.example.com"

  allowed_methods:
    - GET
    - POST
    - PUT
    - PATCH
    - DELETE
    - OPTIONS

  allowed_headers:
    - Authorization
    - Content-Type
    - X-Request-ID
    - X-Idempotency-Key

  exposed_headers:
    - X-RateLimit-Limit
    - X-RateLimit-Remaining

  max_age: 86400
  allow_credentials: true
```

---

## 6. Data Protection

### 6.1 Encryption Architecture

```mermaid
graph TB
    subgraph "Encryption at Rest"
        TDE[Transparent Data Encryption]
        FLE[Field-Level Encryption]
        KMS[Key Management Service]
        HSM[Hardware Security Module]
    end

    subgraph "Encryption in Transit"
        TLS_EXT[TLS 1.3 External]
        MTLS_INT[mTLS Internal]
    end

    subgraph "Key Hierarchy"
        MASTER[Master Key - HSM]
        DEK[Data Encryption Keys]
        FEK[Field Encryption Keys]
    end

    TDE --> KMS
    FLE --> KMS
    KMS --> HSM
    HSM --> MASTER
    MASTER --> DEK
    MASTER --> FEK
```

### 6.2 Data Classification and Protection

| Classification | Examples | At Rest | In Transit | Access |
|----------------|----------|---------|------------|--------|
| **Critical** | Payment tokens | AES-256 + HSM | TLS 1.3 | MFA required |
| **Confidential** | PII (email, phone) | Field encryption | TLS 1.3 | RBAC |
| **Sensitive** | Contract prices | TDE | mTLS | Role-based |
| **Internal** | Product catalog | TDE | mTLS | Authenticated |
| **Public** | Published prices | None | HTTPS | None |

### 6.3 Field-Level Encryption

```sql
-- Encrypted fields in customers table
CREATE TABLE ecommerce.customers (
    customer_id UUID PRIMARY KEY,
    customer_number VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,           -- Display only
    email_encrypted BYTEA NOT NULL,        -- AES-256-GCM encrypted
    email_hash VARCHAR(64) NOT NULL,       -- SHA-256 for lookup
    phone_encrypted BYTEA,
    first_name_encrypted BYTEA,
    last_name_encrypted BYTEA,
    -- ...
);

-- Encryption function
CREATE OR REPLACE FUNCTION encrypt_pii(p_data TEXT)
RETURNS BYTEA AS $$
BEGIN
    RETURN pgp_sym_encrypt(
        p_data,
        current_setting('app.encryption_key'),
        'compress-algo=1, cipher-algo=aes256'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### 6.4 Key Rotation

```yaml
key_rotation:
  master_key:
    rotation_period: 365d
    provider: aws_kms
    key_id: alias/ecommerce-master

  data_encryption_keys:
    rotation_period: 90d
    auto_rotate: true
    versioning: true

  field_encryption_keys:
    rotation_period: 90d
    re_encryption_batch_size: 1000
    re_encryption_delay: 100ms

  tls_certificates:
    rotation_period: 90d
    auto_renew: true
    provider: lets_encrypt
```

---

## 7. Audit Logging

### 7.1 Audit Log Architecture

```mermaid
graph TB
    subgraph "Event Sources"
        API[API Layer]
        SERVICE[Service Layer]
        DATA[Data Layer]
        SECURITY[Security Events]
    end

    subgraph "Audit Pipeline"
        COLLECTOR[Log Collector]
        PROCESSOR[Log Processor]
        ENRICHER[Enricher]
    end

    subgraph "Storage"
        AUDIT_DB[(Audit Database)]
        SIEM[SIEM System]
        ARCHIVE[(Long-term Archive)]
    end

    API --> COLLECTOR
    SERVICE --> COLLECTOR
    DATA --> COLLECTOR
    SECURITY --> COLLECTOR

    COLLECTOR --> PROCESSOR
    PROCESSOR --> ENRICHER
    ENRICHER --> AUDIT_DB
    ENRICHER --> SIEM
    AUDIT_DB -->|90 days| ARCHIVE
```

### 7.2 Audit Events

| Category | Events | Severity | Retention |
|----------|--------|----------|-----------|
| **Authentication** | Login, Logout, Token issued/revoked | INFO/WARN | 90 days |
| **Authorization** | Permission check, Access denied | INFO/WARN | 90 days |
| **Data Access** | PII read, Payment data access | INFO | 90 days |
| **Data Modification** | Create, Update, Delete | INFO | 7 years |
| **Security** | Failed auth, Rate limit, Suspicious activity | WARN/ERROR | 1 year |
| **Administration** | Config change, User management | INFO | 7 years |

### 7.3 Audit Log Schema

```json
{
  "event_id": "uuid",
  "timestamp": "2025-11-26T10:30:00.000Z",
  "event_type": "ORDER_CREATED",
  "category": "DATA_MODIFICATION",
  "severity": "INFO",
  "actor": {
    "user_id": "user-uuid",
    "customer_id": "customer-uuid",
    "type": "CUSTOMER",
    "ip_address": "203.0.113.50",
    "user_agent": "Mozilla/5.0..."
  },
  "resource": {
    "type": "ORDER",
    "id": "order-uuid",
    "attributes": {
      "order_number": "ORD-2025-123456"
    }
  },
  "action": "CREATE",
  "result": "SUCCESS",
  "context": {
    "request_id": "req-uuid",
    "session_id": "sess-uuid",
    "trace_id": "trace-uuid"
  },
  "changes": {
    "before": null,
    "after": {
      "status": "PENDING",
      "total": 149.99
    }
  }
}
```

### 7.4 Security Event Monitoring

```yaml
security_monitoring:
  alerts:
    - name: failed_auth_spike
      condition: "count(event.type='AUTH_FAILED') > 10 in 1m"
      severity: HIGH
      action: notify_security_team

    - name: privilege_escalation
      condition: "event.type='PERMISSION_CHANGE' AND event.severity='WARN'"
      severity: CRITICAL
      action: notify_security_team

    - name: data_exfiltration
      condition: "count(event.type='DATA_ACCESS' AND event.resource.type='PII') > 100 in 5m"
      severity: HIGH
      action: notify_security_team

    - name: rate_limit_abuse
      condition: "count(event.type='RATE_LIMIT_EXCEEDED') > 50 in 1m for same IP"
      severity: MEDIUM
      action: block_ip_temporary

  retention:
    hot: 7d
    warm: 90d
    cold: 365d
    archive: 7y
```

---

## 8. Fraud Prevention

### 8.1 Fraud Detection Architecture

```mermaid
graph TB
    subgraph "Order Flow"
        CHECKOUT[Checkout Request]
        COLLECT[Collect Signals]
        SCORE[Calculate Risk Score]
        DECIDE{Decision}
    end

    subgraph "Risk Signals"
        DEVICE[Device Fingerprint]
        VELOCITY[Velocity Checks]
        ADDRESS[Address Verification]
        PAYMENT[Payment Signals]
        BEHAVIOR[Behavioral Analysis]
    end

    subgraph "Actions"
        APPROVE[Auto Approve]
        REVIEW[Manual Review]
        DECLINE[Auto Decline]
    end

    CHECKOUT --> COLLECT
    DEVICE --> COLLECT
    VELOCITY --> COLLECT
    ADDRESS --> COLLECT
    PAYMENT --> COLLECT
    BEHAVIOR --> COLLECT

    COLLECT --> SCORE
    SCORE --> DECIDE

    DECIDE -->|Score < 30| APPROVE
    DECIDE -->|30 <= Score < 70| REVIEW
    DECIDE -->|Score >= 70| DECLINE
```

### 8.2 Risk Signals

| Signal | Weight | Description |
|--------|--------|-------------|
| New account | +15 | Account created < 24 hours |
| Multiple payment failures | +20 | 3+ failures in session |
| Address mismatch | +10 | Billing != Shipping |
| High value first order | +15 | First order > $500 |
| Known good customer | -20 | 5+ successful orders |
| Verified email | -10 | Email confirmed |
| VPN/Proxy detected | +15 | IP anonymization |
| Velocity violation | +25 | Multiple orders per hour |
| Card country mismatch | +10 | Card != Shipping country |

### 8.3 Fraud Prevention Rules

```yaml
fraud_prevention:
  velocity_checks:
    orders_per_customer_per_hour: 5
    orders_per_card_per_day: 10
    payment_attempts_per_hour: 3

  thresholds:
    high_value_order: 500
    new_account_hours: 24
    address_distance_km: 500

  actions:
    low_risk:  # 0-29
      action: approve
      log: true

    medium_risk:  # 30-49
      action: approve
      flag: true
      additional_verification: email

    high_risk:  # 50-69
      action: hold_for_review
      notification: fraud_team

    critical_risk:  # 70-100
      action: decline
      notification: fraud_team
      block_duration: 24h
```

---

## 9. Secrets Management

### 9.1 Secrets Architecture

```mermaid
graph TB
    subgraph "Vault Cluster"
        VAULT1[Vault Primary]
        VAULT2[Vault Secondary]
        VAULT3[Vault Secondary]
    end

    subgraph "Secret Types"
        DB_CREDS[Database Credentials]
        API_KEYS[API Keys]
        ENCRYPT_KEYS[Encryption Keys]
        CERTS[TLS Certificates]
    end

    subgraph "Consumers"
        APP[Application]
        K8S[Kubernetes]
        CI_CD[CI/CD Pipeline]
    end

    APP -->|Dynamic secrets| VAULT1
    K8S -->|Injected secrets| VAULT1
    CI_CD -->|Build secrets| VAULT1

    VAULT1 --> DB_CREDS
    VAULT1 --> API_KEYS
    VAULT1 --> ENCRYPT_KEYS
    VAULT1 --> CERTS

    VAULT1 -.-> VAULT2
    VAULT1 -.-> VAULT3
```

### 9.2 Secret Types and Rotation

| Secret Type | Storage | Rotation | Access |
|-------------|---------|----------|--------|
| Database credentials | Vault dynamic | 1 hour | JIT |
| API keys (external) | Vault KV | 90 days | Static |
| Encryption keys | Vault Transit | 90 days | API |
| TLS certificates | Vault PKI | 90 days | Auto |
| JWT signing keys | Vault Transit | 365 days | API |
| Service tokens | Vault AppRole | 24 hours | JIT |

### 9.3 Vault Configuration

```yaml
vault:
  address: https://vault.internal:8200

  auth:
    method: kubernetes
    role: ecommerce-service
    mount_path: auth/kubernetes

  secrets:
    database:
      path: database/creds/ecommerce
      ttl: 1h
      max_ttl: 24h

    kv:
      path: secret/ecommerce
      version: 2

    transit:
      path: transit/keys/ecommerce
      type: aes256-gcm96

    pki:
      path: pki/issue/ecommerce
      ttl: 90d
      common_name: ecommerce.internal
```

---

## 10. Compliance Controls

### 10.1 PCI DSS Controls

| Requirement | Control | Implementation |
|-------------|---------|----------------|
| 3.4 Render PAN unreadable | Tokenization | Payment gateway tokens only |
| 4.1 Strong cryptography | TLS 1.3 | All data in transit |
| 6.5 Secure coding | Input validation | Schema validation, sanitization |
| 8.2 Strong authentication | MFA | Admin access |
| 10.2 Audit trail | Audit logging | All access logged |
| 11.2 Vulnerability scanning | DAST/SAST | CI/CD integration |

### 10.2 GDPR Controls

| Right | Implementation | API |
|-------|---------------|-----|
| Access | Data export | GET /api/v1/gdpr/export |
| Rectification | Data update | PUT /api/v1/customers/{id} |
| Erasure | Anonymization | DELETE /api/v1/gdpr/erase |
| Portability | JSON export | GET /api/v1/gdpr/export?format=json |
| Restriction | Processing pause | PUT /api/v1/gdpr/restrict |

### 10.3 Security Headers

```yaml
security_headers:
  Strict-Transport-Security: "max-age=31536000; includeSubDomains; preload"
  X-Content-Type-Options: "nosniff"
  X-Frame-Options: "DENY"
  X-XSS-Protection: "1; mode=block"
  Content-Security-Policy: "default-src 'none'; frame-ancestors 'none'"
  Cache-Control: "no-store, no-cache, must-revalidate"
  Pragma: "no-cache"
  Referrer-Policy: "strict-origin-when-cross-origin"
  Permissions-Policy: "geolocation=(), microphone=(), camera=()"
```

---

## 11. Incident Response

### 11.1 Security Incident Classification

| Severity | Examples | Response Time | Escalation |
|----------|----------|---------------|------------|
| **Critical** | Data breach, Active attack | 15 minutes | Immediate |
| **High** | Auth bypass, Privilege escalation | 1 hour | Security lead |
| **Medium** | Suspicious activity, Policy violation | 4 hours | On-call |
| **Low** | Failed login spike, Unusual patterns | Next day | Ticket |

### 11.2 Incident Response Workflow

```mermaid
stateDiagram-v2
    [*] --> Detected: Alert triggered
    Detected --> Triaged: Initial assessment
    Triaged --> Contained: Isolate affected systems
    Contained --> Investigated: Root cause analysis
    Investigated --> Remediated: Fix vulnerability
    Remediated --> Recovered: Restore services
    Recovered --> Reviewed: Post-incident review
    Reviewed --> [*]: Lessons learned documented
```

### 11.3 Security Contacts

| Role | Responsibility | Escalation |
|------|---------------|------------|
| On-call Engineer | Initial response | < 15 min |
| Security Lead | Incident management | < 1 hour |
| CISO | Executive decisions | < 2 hours |
| Legal | Compliance, Notification | As needed |
| PR | External communication | As needed |

---

## 12. Security Testing

### 12.1 Testing Requirements

| Test Type | Frequency | Scope | Owner |
|-----------|-----------|-------|-------|
| SAST | Every commit | All code | Dev team |
| DAST | Daily | Staging | Security |
| Dependency scan | Every build | All deps | CI/CD |
| Container scan | Every build | All images | CI/CD |
| Penetration test | Quarterly | Production | External |
| Red team | Annually | Full scope | External |

### 12.2 Security Gates

```yaml
security_gates:
  build:
    - sast_scan: no_critical
    - dependency_scan: no_high
    - secret_scan: no_secrets
    - container_scan: no_critical

  deploy_staging:
    - dast_scan: no_critical
    - config_compliance: 100%

  deploy_production:
    - all_staging_gates: passed
    - security_review: approved
    - penetration_test: within_90_days
```

---

## Related Documents

- [SA-System-Overview.md](./SA-System-Overview.md) - System context
- [SA-Service-Integration.md](./SA-Service-Integration.md) - External integrations
- [SA-API-Design.md](./SA-API-Design.md) - API security
- [Security Requirements](../Security%20Requirements.md) - Full requirements

---

## Revision History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-26 | Security Architecture Team | Initial security architecture |
