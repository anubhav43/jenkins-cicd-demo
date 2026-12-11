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
Add your images to a `screenshots/` folder and link them here.
