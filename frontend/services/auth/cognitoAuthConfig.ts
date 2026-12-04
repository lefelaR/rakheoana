import type { AuthProviderProps } from "react-oidc-context";

const requiredPublicEnv = (name: string, value: string | undefined): string => {
  if (!value) {
    throw new Error(`${name} is not set`);
  }
  return value;
};

export const cognitoUserPoolId = requiredPublicEnv(
  "NEXT_PUBLIC_USER_POOL_ID",
  process.env.NEXT_PUBLIC_USER_POOL_ID
);
export const cognitoClientId = requiredPublicEnv(
  "NEXT_PUBLIC_CLIENT_ID",
  process.env.NEXT_PUBLIC_CLIENT_ID
);

const region = cognitoUserPoolId.split("_")[0];

const redirectUri =
  process.env.NEXT_PUBLIC_COGNITO_REDIRECT_URI || "http://localhost:3001";

export const cognitoAuthConfig: AuthProviderProps = {
  authority: `https://cognito-idp.${region}.amazonaws.com/${cognitoUserPoolId}`,
  client_id: cognitoClientId,
  redirect_uri: redirectUri,
  response_type: "code",
  scope: "openid email phone",
  // Login keeps the Cognito user-pool session in local storage.
  // Silent renew would recreate an OIDC user after logout.
  automaticSilentRenew: false,
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};
