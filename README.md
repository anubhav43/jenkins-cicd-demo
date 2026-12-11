# Jenkins CI/CD Pipeline Demo

A Node.js app built, tested and deployed with Jenkins and Docker.

## Pipeline stages
1. **Build**: creates a Docker image tagged with the build number
2. **Test**: runs unit tests inside the image
3. **Deploy**: replaces the running container (port 3000)
4. **Verify**: checks that the app responds

Jenkins polls GitHub every minute and runs the pipeline on new commits.

## Run Jenkins
    docker build -t my-jenkins -f Dockerfile.jenkins .
    docker run -d --name jenkins -u root -p 8080:8080 -v jenkins_home:/var/jenkins_home -v /var/run/docker.sock:/var/run/docker.sock my-jenkins

Note: running as root with the Docker socket is for local learning only.

## Screenshots
### Pipeline stages
![Pipeline](screenshots/1-pipeline.png)
### Console output
![Console](screenshots/2-console.png)
### App version 1
![Version 1](screenshots/3-app-v1.png)
### Automatic trigger
![Auto trigger](screenshots/4-auto-trigger.png)
### App version 2
![Version 2](screenshots/5-app-v2.png)
