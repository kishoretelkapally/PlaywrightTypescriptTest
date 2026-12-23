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

  environment {
    SAUCEDEMO_USERNAME = 'standard_user'
    SAUCEDEMO_PASSWORD = 'secret_sauce'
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
