
pipeline {
    agent any

    environment {
        PATH = "C:/Users/SRI ANUKKRAGHA.S/AppData/Local/Programs/DockerDesktop/resources/bin;${env.PATH}"
    }

    stages {

        stage('git clone') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Anukkragha/jenkins-nodejs.git'

                echo 'Successfully downloaded code from GitHub'
            }
        }

        stage('build') {
            steps {
                bat 'npm install'
                echo 'build completed'
            }
        }

        stage('test') {
            steps {
                bat 'npm test'
                echo 'test completed'
            }
        }

        stage('docker check') {
            steps {
                bat 'where docker'
                bat 'docker version'
                echo 'Docker is accessible'
            }
        }

        stage('docker build') {
            steps {
                bat 'docker build -t jenkins-nodejs .'
                echo 'docker image completed'
            }
        }

        stage('deploy') {
            steps {
                bat 'docker rm -f jenkins-nodejs-container 2>NUL || exit /b 0'
                bat 'docker run -d -p 3000:3000 --name jenkins-nodejs-container jenkins-nodejs'

                echo 'deploy completed'
            }
        }
    }
}
