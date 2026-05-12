Address at least two of the following:
- Why Container Apps over AKS - and when you would choose AKS instead
    - ACA is configured for autoscaling it will scale down to zero when not in
    use, we pay for only what we use
    - We don't need to worry about orchestration layer it is abstracted away
    - AKS is an ideal candidate if the requirements is more control over the
    cluster, any particular infra requirement that is out of the norm(eg:
    memory required for the application is greater than what is offered on ACA)
- Why managed PostgreSQL over a self-hosted database on a VM
    - A managed service comes with their own availability SLAs, we don't need
    to worry about maintaining the availability 
    - Security patches are handled by the provider
    - Point in time recovery if any issue occurs with data
    - CPU and RAM can be provisioned easily
- How you would approach horizontal scaling for the CMS under traffic spikes
    - Use metric based auto scaling(eg: CPU and Memory usage) based on a threshold
    - Offload asset delivery to a CDN/Object storage
    - As the application is read heavy use a read replica and keep a seperate
    instance for writes
