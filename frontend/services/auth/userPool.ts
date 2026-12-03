import { CognitoUserPool, ICognitoStorage, ICognitoUserPoolData } from 'amazon-cognito-identity-js';
import { cognitoClientId, cognitoUserPoolId } from './cognitoAuthConfig';

const memoryStorage = (): ICognitoStorage => {
  const records = new Map<string, string>();

  return {
    getItem: (key) => (records.has(key) ? records.get(key)! : null),
    setItem: (key, value) => {
      records.set(key, value);
    },
    removeItem: (key) => {
      records.delete(key);
    },
    clear: () => {
      records.clear();
    },
  };
};

/** Same store the pool reads and login writes, so logout can see every record. */
export const cognitoStorage: ICognitoStorage =
  typeof window === 'undefined' ? memoryStorage() : window.localStorage;

const poolData: ICognitoUserPoolData = {
  UserPoolId: cognitoUserPoolId,
  ClientId: cognitoClientId,
  Storage: cognitoStorage,
};

const UserPool = new CognitoUserPool(poolData);

export default UserPool;
