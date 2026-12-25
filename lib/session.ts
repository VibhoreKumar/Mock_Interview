export type Session = {
  id: string;
  questions: string[];
  answers: string[];
};

const key = (id: string) => `session:${id}`;

export function saveSession(session: Session): boolean {
  try {
    localStorage.setItem(key(session.id), JSON.stringify(session));
    return true;
  } catch {
    return false;
  }
}

export function loadSession(id: string): Session | null {
  try {
    return JSON.parse(localStorage.getItem(key(id)) ?? "null");
  } catch {
    return null;
  }
}
