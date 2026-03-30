import {
  CognitoUserPool,
  CognitoUser,
  AuthenticationDetails
} from "amazon-cognito-identity-js";

const poolData = {
  UserPoolId: "us-east-2_27R7Bq6If",
  ClientId: "5v7a3th5ggljquaeuoh0crv2gr"
};

const userPool = new CognitoUserPool(poolData);

export const login = (username, password) => {
  const user = new CognitoUser({
    Username: username,
    Pool: userPool
  });

  const authDetails = new AuthenticationDetails({
    Username: username,
    Password: password
  });

  return new Promise((resolve, reject) => {
    user.authenticateUser(authDetails, {
      onSuccess: (result) => {
        resolve(result.getIdToken().getJwtToken());
      },
      onFailure: (err) => reject(err)
    });
  });
};

export const register = (email, password) => {
  return new Promise((resolve, reject) => {
    userPool.signUp(
      email,
      password,
      [
        {
          Name: "email",
          Value: email
        }
      ],
      null,
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};

export const confirmUser = (email, code) => {
  const user = new CognitoUser({
    Username: email,
    Pool: userPool
  });

  return new Promise((resolve, reject) => {
    user.confirmRegistration(code, true, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
};
