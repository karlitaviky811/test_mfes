pipeline {
    agent none
    parameters {
        booleanParam(name: 'FORCE_DEPLOY', defaultValue: false, description: 'Forzar build y deploy de todos los microfrontends, ignorando changeset')
    }

    stages {
        stage('Microfrontends Pipeline') {
            matrix {
                axes {
                    axis {
                        name 'MFE_NAME'
                        values 'mfe_auth', 'mfe_host', 'mfe_origination'
                    }
                }
                stages {
                    stage('Build') {
                        when {
                            anyOf {
                                changeset "projects/project-sac/${MFE_NAME}/**"
                                changeset "shared/**"
                                expression { params.FORCE_DEPLOY }
                            }
                        }
                        agent {
                            docker {
                                image "${nodeImage}"
                                // Workspace unico por MFE: evita que ramas paralelas del matrix
                                // (que comparten volumen via --volumes-from) pisen el mismo dist.
                                customWorkspace "/var/jenkins_home/workspace/crdx-atlasfe-${environment}-${MFE_NAME}"
                            }
                        }
                        steps {
                            sh 'npm install -g bun'
                            sh 'bun install --frozen-lockfile'
                            script {
                                def extraArgs = (MFE_NAME == 'mfe_host') ? "--base=/mfe_host/" : ""
                                sh "export NODE_OPTIONS=--max_old_space_size=8192 && NX_NO_CLOUD=true npx nx build ${MFE_NAME} ${extraArgs} --configuration=${environment}"
                            }
                            sh "echo '=== remoteEntry.js location ===' && find . -name 'remoteEntry.js' 2>/dev/null | head -5 || echo 'NOT FOUND'"
                            sh "find projects/project-sac/${MFE_NAME}/dist/${MFE_NAME} -type f | head -10"
                            stash name: "dist_${MFE_NAME}", includes: "projects/project-sac/${MFE_NAME}/dist/${MFE_NAME}/**"
                        }
                    }

                    stage('Deploy') {
                        when {
                            anyOf {
                                changeset "projects/project-sac/${MFE_NAME}/**"
                                changeset "shared/**"
                                expression { params.FORCE_DEPLOY }
                            }
                        }
                        agent { label 'jenkins-host' }
                        steps {
                            unstash "dist_${MFE_NAME}"
                            script {
                                deployMFE(MFE_NAME)
                                if (MFE_NAME == 'mfe_host') {
                                    createAndDeployRootIndex()
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

def deployMFE(folderName) {
    withCredentials([sshUserPrivateKey(credentialsId: 'jenkins-ssh', keyFileVariable: 'keyfile', usernameVariable: 'username')]) {
        sh "ssh -i ${keyfile} ${username}@${sftpDestServer} 'mkdir -p /var/www/atlasFE/${folderName} && rm -rf /var/www/atlasFE/${folderName}/*'"
        sh "scp -i ${keyfile} -r projects/project-sac/${folderName}/dist/${folderName}/* ${username}@${sftpDestServer}:/var/www/atlasFE/${folderName}/"
    }
}

def createAndDeployRootIndex() {
    withCredentials([sshUserPrivateKey(credentialsId: 'jenkins-ssh', keyFileVariable: 'keyfile', usernameVariable: 'username')]) {
        sh """
            echo '<!DOCTYPE html>
            <html>
            <head>
                <meta http-equiv="refresh" content="0; url=./mfe_host/">
                <script type="text/javascript">
                    window.location.href = "./mfe_host/"
                </script>
                <title>Redirecting...</title>
            </head>
            <body>
                Si no eres redirigido, <a href="./mfe_host/">haz clic aquí</a>.
            </body>
            </html>' > root_index.html
        """
        sh "scp -i ${keyfile} root_index.html ${username}@${sftpDestServer}:/var/www/atlasFE/index.html"
    }
}
