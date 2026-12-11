pipeline {
    agent any

    triggers {
        pollSCM('* * * * *')   // check GitHub every minute for new commits
    }

    environment {
        IMAGE = 'jenkins-demo-app'
        CONTAINER = 'jenkins-demo'
    }

    stages {
        stage('Build') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER .'
            }
        }
        stage('Test') {
            steps {
                sh 'docker run --rm $IMAGE:$BUILD_NUMBER node --test'
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker rm -f $CONTAINER || true'
                sh 'docker run -d --name $CONTAINER -p 3000:3000 $IMAGE:$BUILD_NUMBER'
            }
        }
        stage('Verify') {
            steps {
                sh 'sleep 3'
                sh 'docker exec $CONTAINER wget -qO- http://127.0.0.1:3000'
            }
        }
    }

    post {
        success { echo 'Deployed successfully' }
        failure { echo 'Pipeline failed, check the console output' }
    }
}
