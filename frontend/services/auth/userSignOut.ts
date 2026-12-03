import UserPool, { cognitoStorage } from "./userPool";
import { cognitoClientId } from "./cognitoAuthConfig";

const clientPrefix = `CognitoIdentityServiceProvider.${cognitoClientId}`;

const authKey = (key: string) =>
  key.startsWith(clientPrefix) || key.startsWith("oidc.");

const removeAuthKeys = (store: Storage) => {
  const keys: string[] = [];

  for (let index = 0; index < store.length; index += 1) {
    const key = store.key(index);
    if (key && authKey(key)) {
      keys.push(key);
    }
  }

  keys.forEach((key) => store.removeItem(key));
};

/**
 * Drops the Cognito user-pool session and every browser record login writes:
 * pool tokens, device keys, and the OIDC user stored by the auth provider.
 * Navigation does not call this. The session stays until logout.
 */
const userSignOut = async (): Promise<void> => {
  const user = UserPool.getCurrentUser();
  if (user) {
    user.signOut();
  }

  if (typeof window === "undefined") {
    cognitoStorage.clear();
    return;
  }

  removeAuthKeys(window.localStorage);
  removeAuthKeys(window.sessionStorage);

  if (cognitoStorage !== window.localStorage) {
    cognitoStorage.clear();
  }
};

export default userSignOut;
