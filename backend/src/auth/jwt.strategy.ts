import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { passportJwtSecret } from 'jwks-rsa';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // We use JWKS (JSON Web Key Set) to validate the token's signature dynamically.
      // This ensures that only tokens actually issued by our Auth0 domain are accepted.
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        // STRICTLY construct the JWKS URL
        jwksUri: `https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`,
      }),
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // check for BOTH audience and issuer strictly
      audience: process.env.AUTH0_AUDIENCE,
      issuer: `https://${process.env.AUTH0_DOMAIN}/`, // Auth0 ALWAYS adds a trailing slash here
      algorithms: ['RS256'],
    });
  }

  // Once the token is validated, this payload is attached to the Request object
  // so we can access user details in our Resolvers.
  validate(payload: unknown): unknown {
    return payload;
  }
}
