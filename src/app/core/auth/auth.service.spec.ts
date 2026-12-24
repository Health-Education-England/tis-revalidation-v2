import { TestBed } from "@angular/core/testing";
import { provideHttpClientTesting } from "@angular/common/http/testing";
import { HttpClient, provideHttpClient, withInterceptorsFromDi } from "@angular/common/http";
import { AuthService } from "./auth.service";
import { EMPTY, firstValueFrom } from "rxjs";
import { authWrapper } from "./auth-wrapper";
import { AuthSession } from "aws-amplify/auth";

describe("AuthService", () => {
  let service: AuthService;
  let http: HttpClient;
  const defaultPayload: { [key: string]: any } = {
    given_name: "Name",
    family_name: "FName"
  };
  const userNameClaimKey = "preferred_username";
  defaultPayload[userNameClaimKey] = "dummy@dummy.com";
  defaultPayload["user_permissions"] = ["permission1", "permission2"];
  defaultPayload["cognito:groups"] = ["1-DBC", "2-DBC"];

  beforeEach(() => {
    TestBed.configureTestingModule({
    imports: [],
    providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting()]
});
    service = TestBed.inject(AuthService);
    http = TestBed.inject(HttpClient);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should give the current user session when currentSession is called", async () => {
    spyOn(authWrapper, "fetchAuthSession").and.callFake(() =>
      Promise.resolve(createMockSession(defaultPayload))
    );

    await firstValueFrom(service.currentSession());

    expect(service.userName).toBe("dummy@dummy.com");
    expect(service.fullName).toBe("Name FName");
    expect(service.isRevalAdmin).toBeFalsy();
    expect(service.isRevalApprover).toBeFalsy();
    expect(service.isRevalBeta).toBeFalsy();
    expect(service.inludesLondonDbcs).toBeFalsy();
  });

  it("should isRevalAdmin to be truthy when user has the modify permission", async () => {
    const payload: { [key: string]: any } = { ...defaultPayload };
    payload["user_permissions"] = ["permission1", "revalidation:modify"];

    spyOn(authWrapper, 'fetchAuthSession').and.callFake(() =>
      Promise.resolve(createMockSession(payload))
    );

    await firstValueFrom(service.currentSession());

    expect(service.isRevalAdmin).toBeTruthy();
    expect(service.isRevalApprover).toBeFalsy();
  });

  it("should isRevalApprover to be truthy when user has the submit permission", async () => {
    const payload: { [key: string]: any } = { ...defaultPayload };
    payload["user_permissions"] = ["revalidation:modify", "revalidation:submit"];

    spyOn(authWrapper, 'fetchAuthSession').and.callFake(() =>
      Promise.resolve(createMockSession(payload))
    );

    await firstValueFrom(service.currentSession());

    expect(service.isRevalAdmin).toBeTruthy();
    expect(service.isRevalApprover).toBeTruthy();
  });

  it("should isRevalBeta to be truthy when user has the beta permission", async () => {
    const payload: { [key: string]: any } = { ...defaultPayload };
    payload["user_permissions"] = ["revalidation:beta"];

    spyOn(authWrapper, 'fetchAuthSession').and.callFake(() =>
      Promise.resolve(createMockSession(payload))
    );

    await firstValueFrom(service.currentSession());

    expect(service.isRevalBeta).toBeTruthy();
    expect(service.isRevalAdmin).toBeFalsy();
  });

  it("should not grant admin access from role names alone", async () => {
    const payload: { [key: string]: any } = { ...defaultPayload };
    payload["cognito:roles"] = ["RevalAdmin", "RevalApprover", "RevalBeta"];

    spyOn(authWrapper, 'fetchAuthSession').and.callFake(() =>
      Promise.resolve(createMockSession(payload))
    );

    await firstValueFrom(service.currentSession());

    expect(service.isRevalAdmin).toBeFalsy();
    expect(service.isRevalApprover).toBeFalsy();
    expect(service.isRevalBeta).toBeFalsy();
  });

  it("should include all london dbcs in userDesignatedBodies when user is assigned to any london dbc", () => {
    const payload: { [key: string]: any } = { ...defaultPayload };
    payload["cognito:groups"] = ["1-DBC", "2-DBC", "1-1RUZV1D"];

    spyOn(authWrapper, 'fetchAuthSession').and.callFake(() =>
      Promise.resolve(createMockSession(payload))
    );

    service.currentSession().subscribe((curresntSession) => {
      expect(service.inludesLondonDbcs).toBeTruthy();
      expect(service.userDesignatedBodies.length).toBe(6);
    });
  });

  it("should permissions be empty when user_permissions is null", async () => {
    const payload: { [key: string]: any } = { ...defaultPayload };
    payload["user_permissions"] = null;

    spyOn(authWrapper, 'fetchAuthSession').and.callFake(() =>
      Promise.resolve(createMockSession(payload))
    );

    await firstValueFrom(service.currentSession());

    expect(service.permissions.length).toBe(0);
  });

  it("should dbcs be empty when user cognito:groups is null", () => {
    const payload: { [key: string]: any } = { ...defaultPayload };
    payload["cognito:groups"] = null;

    spyOn(authWrapper, 'fetchAuthSession').and.callFake(() =>
      Promise.resolve(createMockSession(payload))
    );

    service.currentSession().subscribe((curresntSession) => {
      expect(service.userDesignatedBodies.length).toBe(0);
    });
  });

  it("should invoke signin when currentsession is not avaialbel", () => {
    spyOn(service, "currentSession").and.returnValue(EMPTY);

    spyOn(service, "signIn");

    service.currentSession().subscribe(
      () => {},
      (error) => {
        expect(service.signIn).toHaveBeenCalled();
      }
    );
  });

  it("should invoke signin when signin called", async () => {
    const signInWithRedirect = "signInWithRedirect";
    spyOn(authWrapper, signInWithRedirect).and.returnValue(Promise.resolve());

    await service.signIn();
    expect(authWrapper[signInWithRedirect]).toHaveBeenCalled();
  });

  it("should invoke signOut when signOut called", async () => {
    const signOut = "signOut";
    spyOn(authWrapper, signOut).and.returnValue(Promise.resolve());

    await service.signOut();
    expect(authWrapper[signOut]).toHaveBeenCalled();
  });

  function createMockSession(payload: {
    [key: string]: any;
  }): AuthSession {
    return {
      tokens: {
        idToken: {
          payload,
          toString: () => null,
        },
        accessToken: {
          payload,
          toString: () => null,
        }
      }
    };
  }
});
