// AuthenticationServices: passkeys de plataforma (macOS 12). Sin soporte: clases vacías.
#import "stub.h"
EXPORT NSString *const ASAuthorizationPublicKeyCredentialAttestationKindNone = @"none";
EXPORT NSString *const ASAuthorizationPublicKeyCredentialUserVerificationPreferenceDiscouraged = @"discouraged";
EXPORT NSString *const ASAuthorizationPublicKeyCredentialUserVerificationPreferencePreferred = @"preferred";
EXPORT NSString *const ASAuthorizationPublicKeyCredentialUserVerificationPreferenceRequired = @"required";
STUBCLASS(ASAuthorizationPlatformPublicKeyCredentialAssertion, NSObject)
STUBCLASS(ASAuthorizationPlatformPublicKeyCredentialDescriptor, NSObject)
STUBCLASS(ASAuthorizationPlatformPublicKeyCredentialProvider, NSObject)
STUBCLASS(ASAuthorizationPlatformPublicKeyCredentialRegistration, NSObject)
