export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (!error.response) {
    return error.code === 'ECONNABORTED'
      ? 'The request took too long. Please try again.'
      : 'We could not reach the server. Check your connection and try again.';
  }

  const data = error.response.data;

  if (data?.errors?.length) {
    return data.errors.map((item) => item.message).join(' ');
  }

  if (data?.message) {
    return data.message;
  }

  // The dev proxy answers with a bare 5xx when the API process is not running,
  // so show that instead of a misleading "wrong password" style message.
  if (error.response.status >= 500) {
    return 'The API server is not responding. Start it with "npm run dev" in the project root, then try again.';
  }

  return fallback;
}
