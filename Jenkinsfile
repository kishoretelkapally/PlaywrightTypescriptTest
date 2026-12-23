pipeline {
  agent {
    docker {
      image 'mcr.microsoft.com/playwright:v1.66.1-noble'
      args '--ipc=host'
    }
  }

  options {
    timestamps()
    timeout(time: 30, unit: 'MINUTES')
  }

  stages {
    stage('Install dependencies') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Run Playwright tests') {
      steps {
        withCredentials([
          usernamePassword(
            credentialsId: 'rahul-test-account',
            usernameVariable: 'RAHUL_EMAIL',
            passwordVariable: 'RAHUL_PASSWORD'
          ),
          usernamePassword(
            credentialsId: 'sauce-demo-test-account',
            usernameVariable: 'SAUCEDEMO_USERNAME',
            passwordVariable: 'SAUCEDEMO_PASSWORD'
          )
        ]) {
          sh 'npm test'
        }
      }
    }
  }

  post {
    always {
      archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
    }
  }
}
