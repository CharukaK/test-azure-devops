**How secrets move from .env files to Azure Key Vault**
- First we need to create the secrets in the Azure Key Vault, that corresponds
to the secrets 
- Then we need to allow ACA to read from the key value store
- Inject by mapping specific secrets to environment variables

**Why local volumes don't work in production and what replaces them**
- Managed Container apps run in a seperate infrastructure outside your physical
devices, and in a distributed manner and if the app scales for multiple
instances we need a shared storage
- Use azure blob storage so that all the assets live in a centralized storage
that can be accessed by all the instances

**Why containers must be stateless in production**
- They can scale easily, if the containers were stateful we would need to worry
about how to route traffic depending on the current state of the instance
- If the container crashes it would have minimal effect and one container can
be spin up to easily replace the crashed one

**How you would configure health checks for Container Apps**
- ACA uses liveness and readiness probes to manage container lifecycle
    - liveness - is the app up and running
    - readiness - is the app ready to handle traffic
- Point the probes to the server's health check endpoint
