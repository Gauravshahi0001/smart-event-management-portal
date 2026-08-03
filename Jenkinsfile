pipeline {
    agent any

    environment {
        IMAGE_NAME = "gauravshahi0001/smart-event-management-portal"
        IMAGE_TAG = "latest"
    }

    stages {

        stage('Clone Repository') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
    steps {
        sh 'npm install --legacy-peer-deps'
    }
}

        stage('Build React App') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME:$IMAGE_TAG .'
            }
        }
stage('Push Docker Image') {
    steps {
        withCredentials([
            usernamePassword(
                credentialsId: 'dockerhub',
                usernameVariable: 'DOCKER_USER',
                passwordVariable: 'DOCKER_PASS'
            )
        ]) {
            sh '''
                echo "=== Docker Credential Debug ==="
                echo "Username: $DOCKER_USER"
                echo "Password length: ${#DOCKER_PASS}"

                docker logout || true

                printf "%s" "$DOCKER_PASS" | docker login \
                    --username "$DOCKER_USER" \
                    --password-stdin

                docker push $IMAGE_NAME:$IMAGE_TAG
            '''
        }
    }
}

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                kubectl set image deployment/frontend-deployment \
                smart-event-container=$IMAGE_NAME:$IMAGE_TAG \
                -n smart-event

                kubectl rollout status deployment/frontend-deployment -n smart-event
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment Successful'
        }

        failure {
            echo 'Pipeline Failed'
        }
    }
}