import UserPool from './userPool';
import User, { AuthenticationStatus } from 'models/user.model';

const notLoggedIn = () => ({ message: 'User not logged in' });

const checkSession = () => {
    return new Promise((resolve, reject) => {
        const cognitoUser = UserPool.getCurrentUser();
        if (cognitoUser == null) {
            reject(notLoggedIn());
            return;
        }

        cognitoUser.getSession(function (err: any, session: any) {
            if (err) {
                reject(err);
                return;
            }
            if (!session || !session.isValid()) {
                reject(notLoggedIn());
                return;
            }

            cognitoUser.getUserAttributes(function (attrErr, attributes) {
                if (attrErr || !attributes) {
                    reject(attrErr ?? notLoggedIn());
                    return;
                }

                const attr = { ...attributes };
                const user = new User();
                user.id = attr['0'].Value;
                user.firstName = attr['2'].Value;
                user.lastName = attr['3'].Value;
                user.email = attr['4'].Value;
                user.authStatus = AuthenticationStatus.Authenticated;
                resolve(user);
            });
        });
    });
};

export default checkSession;
