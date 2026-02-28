import {createCookieSessionStorage, type Session} from '@shopify/remix-oxygen';

export class AppSession {
  public isPending = false;
  #sessionStorage: ReturnType<typeof createCookieSessionStorage>;
  #session: Session;

  constructor(
    sessionStorage: ReturnType<typeof createCookieSessionStorage>,
    session: Session,
  ) {
    this.#sessionStorage = sessionStorage;
    this.#session = session;
  }

  static async init(request: Request, secrets: string[]) {
    const storage = createCookieSessionStorage({
      cookie: {
        name: 'session',
        httpOnly: true,
        path: '/',
        sameSite: 'lax',
        secrets,
      },
    });

    const session = await storage.getSession(request.headers.get('Cookie'));
    return new AppSession(storage, session);
  }

  get has() {
    return this.#session.has;
  }

  get(key: string) {
    return this.#session.get(key);
  }

  destroy() {
    return this.#sessionStorage.destroySession(this.#session);
  }

  flash(key: string, value: any) {
    this.#session.flash(key, value);
  }

  unset(key: string) {
    this.isPending = true;
    this.#session.unset(key);
  }

  set(key: string, value: any) {
    this.isPending = true;
    this.#session.set(key, value);
  }

  commit() {
    return this.#sessionStorage.commitSession(this.#session);
  }
}
