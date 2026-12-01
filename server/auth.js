export function getChatGPTUser(request) {
  const { headers } = request;
  const userId = headers.get('oai-authenticated-user-id');
  const email = headers.get('oai-authenticated-user-email');
  if (!userId || !email) return null;

  let displayName = email;
  const encodedName = headers.get('oai-authenticated-user-full-name');
  if (encodedName && headers.get('oai-authenticated-user-full-name-encoding') === 'percent-encoded-utf-8') {
    try {
      displayName = decodeURIComponent(encodedName);
    } catch {
      // Display the email when Dispatch supplies an invalid encoded name.
    }
  }
  return { userId, displayName, email };
}

export function accountLinks(invite) {
  const account = new URL('/account', 'https://app.local');
  if (invite) account.searchParams.set('invite', invite);
  return {
    signIn: account.pathname + account.search,
    signOut: '/',
  };
}
